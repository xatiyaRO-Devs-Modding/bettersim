# -*- coding: utf-8 -*-
"""Rechaza userscripts que puedan colarse con código remoto u ofuscado.

Revisa el árbol del repositorio, no solo el diff: un archivo nuevo tiene
que cumplir las mismas reglas que el script que ya está en main.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]

EXTENSIONES = {".md", ".yml", ".yaml", ".py", ".txt", ".json", ".mjs"}
NOMBRES_SUELTOS = {"LICENSE", ".gitignore", "CODEOWNERS"}
CARPETAS_IGNORADAS = {
    ".git",
    "node_modules",
    "tmp",
    "test-results",
    "playwright-report",
    "blob-report",
}

URL_ACTUALIZACION = (
    "https://raw.githubusercontent.com/xatiyaRO-Devs-Modding/bettersim/main/"
    "xatiyaroBetterSim.user.js"
)
LINEA_ACTUALIZACION = re.compile(
    r"^\s*//\s*@(?:updateURL|downloadURL)\s+" + re.escape(URL_ACTUALIZACION) + r"\s*$"
)

HOSTS_URL = {
    "xatiyaro.net",
    "www.xatiyaro.net",
    "creativecommons.org",
    "www.creativecommons.org",
}
HOSTS_MATCH = {"xatiyaro.net", "www.xatiyaro.net"}

PATRONES = [
    (re.compile(r"\beval\s*\("), "eval() ejecuta texto como código"),
    (re.compile(r"\bnew\s+Function\s*\("), "new Function() ejecuta texto como código"),
    (re.compile(r"(?<![\w$.])Function\s*\(\s*['\"`]"), "Function() con un literal"),
    (re.compile(r"document\.writeln?\s*\("), "document.write puede inyectar HTML"),
    (re.compile(r"\bGM_[A-Za-z]+"), "API GM_: el script debe seguir con @grant none"),
    (re.compile(r"\bGM\."), "API GM.: el script debe seguir con @grant none"),
    (re.compile(r"\bunsafeWindow\b"), "unsafeWindow no hace falta con @grant none"),
    (re.compile(r"\bWebSocket\s*\("), "WebSocket abre un canal fuera de la página"),
    (re.compile(r"\bXMLHttpRequest\b"), "XMLHttpRequest puede sacar datos del navegador"),
    (re.compile(r"\bfetch\s*\("), "fetch() puede sacar datos del navegador"),
    (re.compile(r"sendBeacon\s*\("), "sendBeacon puede sacar datos del navegador"),
    (re.compile(r"importScripts\s*\("), "importScripts carga código remoto"),
    (re.compile(r"(?<![\w$.])import\s*\("), "import() dinámico carga código remoto"),
    (re.compile(r"chrome\.runtime|browser\.runtime"), "API de extensión"),
    (re.compile(r"fromCharCode\s*\("), "fromCharCode se usa para ofuscar"),
    (re.compile(r"\bunescape\s*\("), "unescape se usa para ofuscar"),
    (re.compile(r"set(?:Timeout|Interval)\s*\(\s*['\"`]"), "un timer con texto ejecuta código"),
    (re.compile(r"javascript\s*:", re.I), "URL javascript:"),
    (re.compile(r"data\s*:\s*text/html", re.I), "data:text/html puede inyectar una página"),
    (re.compile(r"\batob\s*\(\s*['\"`]"), "atob() de un literal esconde código"),
    (re.compile(r"\bbtoa\s*\(\s*['\"`]"), "btoa() de un literal esconde datos"),
    (re.compile(r"webhook\.site|pipedream\.net|requestbin|ngrok|pastebin\.com", re.I), "servicio típico de exfiltración"),
    (re.compile(r"discord(?:app)?\.com/api/webhooks", re.I), "webhook de Discord"),
    (re.compile(r"cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com", re.I), "CDN que puede cargar un script"),
    (re.compile(r"raw\.githubusercontent\.com", re.I), "código alojado fuera de este archivo"),
    (re.compile(r"<(?:script|iframe|object|embed)\b", re.I), "etiqueta que carga o ejecuta contenido"),
]
MANEJADOR = re.compile(r"\bon[a-z]+\s*=\s*(['\"])(.*?)\1", re.I)
MANEJADOR_SIMPLE = re.compile(r"[\w.]+\(\)")

URL = re.compile(r"https?://[^\s'\"`<>)\\]+", re.I)
DIRECTIVA = re.compile(r"^\s*//\s*@([A-Za-z]+)\s+(\S.*?)\s*$")
HEX_LARGO = re.compile(r"(?:\\x[0-9a-fA-F]{2}){8,}")
LITERAL = re.compile(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`", re.S)
USES = re.compile(r"uses:\s*([^\s#]+)")
SHA = re.compile(r"@[0-9a-f]{40}$")


def host_de(url: str) -> str:
    sin_esquema = url.split("://", 1)[1]
    return sin_esquema.split("/", 1)[0].split(":", 1)[0].lower().rstrip(".")


def archivos_rastreables() -> list[Path]:
    encontrados = []
    for ruta in RAIZ.rglob("*"):
        if not ruta.is_file():
            continue
        if CARPETAS_IGNORADAS.intersection(ruta.relative_to(RAIZ).parts):
            continue
        encontrados.append(ruta)
    return encontrados


def revisar_inventario(rutas: list[Path], fallos: list[str]) -> list[Path]:
    scripts = []
    for ruta in rutas:
        relativo = ruta.relative_to(RAIZ).as_posix()
        nombre = ruta.name
        if nombre.endswith(".user.js"):
            scripts.append(ruta)
            continue
        if nombre in NOMBRES_SUELTOS or ruta.suffix.lower() in EXTENSIONES:
            continue
        fallos.append(f"{relativo}: tipo de archivo no permitido en este repositorio")
    if not scripts:
        fallos.append("No hay ningún .user.js. Este repositorio publica el userscript.")
    return scripts


def metadatos(texto: str) -> list[tuple[str, str]]:
    if "==UserScript==" not in texto or "==/UserScript==" not in texto:
        return []
    bloque = texto.split("==UserScript==", 1)[1].split("==/UserScript==", 1)[0]
    pares = []
    for linea in bloque.splitlines():
        coincidencia = DIRECTIVA.match(linea)
        if coincidencia:
            pares.append((coincidencia.group(1).lower(), coincidencia.group(2).strip()))
    return pares


def revisar_userscript(ruta: Path, fallos: list[str]) -> None:
    relativo = ruta.relative_to(RAIZ).as_posix()
    texto = ruta.read_text(encoding="utf-8")
    if "@license" not in texto or "CC-BY-NC-SA-4.0" not in texto:
        fallos.append(f"{relativo}: falta la licencia CC-BY-NC-SA-4.0")
    if not re.search(r"Cavi", texto):
        fallos.append(f"{relativo}: falta el crédito de Cavi")
    for autor in ("ROratorio", "Doddler", "Gandi", "Triper", "Kurimet", "XatiyaRO"):
        if autor not in texto:
            fallos.append(f"{relativo}: falta el crédito de {autor}")

    pares = metadatos(texto)
    if not pares:
        fallos.append(f"{relativo}: falta el bloque UserScript")
        return

    grants = [valor for clave, valor in pares if clave == "grant"]
    if grants != ["none"]:
        fallos.append(f"{relativo}: @grant tiene que ser exactamente none")
    for clave in ("updateurl", "downloadurl"):
        valores = [valor for nombre, valor in pares if nombre == clave]
        if valores != [URL_ACTUALIZACION]:
            fallos.append(
                f"{relativo}: @{clave} tiene que ser el script de main de este repositorio"
            )
    for clave, valor in pares:
        if clave in {"updateurl", "downloadurl"}:
            continue
        if clave in {"require", "resource", "connect", "include"}:
            fallos.append(f"{relativo}: @{clave} está prohibido ({valor})")
        if clave in {"match", "exclude-match"}:
            host = host_de(valor.replace("*://", "https://").replace("//", "https://", 1))
            host = host.lstrip("*.").split("*", 1)[0]
            if host not in HOSTS_MATCH:
                fallos.append(f"{relativo}: @{clave} fuera de xatiyaro.net ({valor})")

    for numero, linea in enumerate(texto.splitlines(), 1):
        if LINEA_ACTUALIZACION.match(linea):
            continue
        if len(linea) > 500:
            fallos.append(f"{relativo}:{numero}: línea demasiado larga ({len(linea)} caracteres)")
        if HEX_LARGO.search(linea):
            fallos.append(f"{relativo}:{numero}: secuencia hexadecimal típica de ofuscación")
        for patron, motivo in PATRONES:
            if patron.search(linea):
                fallos.append(f"{relativo}:{numero}: {motivo}")
        for url in URL.findall(linea):
            if host_de(url) not in HOSTS_URL:
                fallos.append(f"{relativo}:{numero}: URL no permitida ({url})")
        for _, valor in MANEJADOR.findall(linea):
            if not MANEJADOR_SIMPLE.fullmatch(valor):
                fallos.append(
                    f"{relativo}:{numero}: manejador HTML que no es una llamada simple ({valor})"
                )

    for literal in LITERAL.findall(texto):
        cuerpo = literal[1:-1]
        compacto = re.sub(r"\s+", "", cuerpo)
        if len(compacto) >= 240 and re.fullmatch(r"[A-Za-z0-9+/=]+", compacto):
            fallos.append(f"{relativo}: literal en base64, posible carga ofuscada")


def revisar_regla_de_actualizacion(fallos: list[str]) -> None:
    """La URL permitida vive en la regla. Cambiarla tiene que tumbar el control de main."""
    regla = RAIZ / ".github" / "semgrep" / "riesgos.yml"
    if not regla.is_file():
        fallos.append("falta .github/semgrep/riesgos.yml")
        return
    texto = regla.read_text(encoding="utf-8")
    ancla = "(?!" + URL_ACTUALIZACION.replace(".", r"\.")
    if "actualizacion-no-oficial" not in texto or ancla not in texto:
        fallos.append(
            "la regla de riesgos tiene que seguir fijando @updateURL y @downloadURL "
            "al script de main de este repositorio"
        )


def revisar_workflow(ruta: Path, fallos: list[str]) -> None:
    relativo = ruta.relative_to(RAIZ).as_posix()
    texto = ruta.read_text(encoding="utf-8")
    if "pull_request_target" in texto:
        fallos.append(f"{relativo}: pull_request_target ejecuta el workflow del PR con permisos del repositorio")
    if re.search(r"contents:\s*write", texto) or re.search(r"permissions:\s*write", texto):
        fallos.append(f"{relativo}: el workflow no puede pedir permiso de escritura")
    if not re.search(r"(?m)^permissions:\s*\n\s+contents:\s+read\s*$", texto):
        fallos.append(f"{relativo}: tiene que declarar permissions.contents = read")
    if re.search(r"curl[^\n|]*\|\s*(?:sh|bash)|wget[^\n|]*\|\s*(?:sh|bash)", texto):
        fallos.append(f"{relativo}: no se puede instalar software con curl|bash")
    for uso in USES.findall(texto):
        if not SHA.search(uso):
            fallos.append(f"{relativo}: la acción {uso} tiene que ir fijada a un commit de 40 caracteres")


def main() -> int:
    fallos: list[str] = []
    rutas = archivos_rastreables()
    scripts = revisar_inventario(rutas, fallos)
    revisar_regla_de_actualizacion(fallos)
    for script in scripts:
        revisar_userscript(script, fallos)
    workflows = list((RAIZ / ".github" / "workflows").glob("*.yml")) + list(
        (RAIZ / ".github" / "workflows").glob("*.yaml")
    )
    if not workflows:
        fallos.append("Falta el workflow de seguridad")
    for workflow in workflows:
        revisar_workflow(workflow, fallos)

    if fallos:
        print("Revisión de seguridad: rechazada")
        for fallo in fallos:
            print(f"- {fallo}")
        return 1
    print(f"Revisión de seguridad: aceptada ({len(scripts)} userscript)")
    return 0


if __name__ == "__main__":
    sys.exit(main())

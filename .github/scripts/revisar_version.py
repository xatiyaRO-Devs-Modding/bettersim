# -*- coding: utf-8 -*-
"""La versión del userscript solo puede quedarse o subir un salto semver.

Desde 1.2.3 los únicos valores siguientes son 2.0.0, 1.3.0 y 1.2.4.
"""

from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(os.environ.get("RAIZ", Path.cwd()))
VERSION = re.compile(r"^//\s*@version\s+(\S+)\s*$")
SEMVER = re.compile(r"^\d+\.\d+\.\d+$")
CONSTANTE = re.compile(r'^\s*const VERSION_DEL_SCRIPT = "([^"]*)";\s*$', re.M)


def versiones_de(texto: str) -> list[str]:
    if "==UserScript==" not in texto or "==/UserScript==" not in texto:
        return []
    bloque = texto.split("==UserScript==", 1)[1].split("==/UserScript==", 1)[0]
    encontradas = []
    for linea in bloque.splitlines():
        coincidencia = VERSION.match(linea)
        if coincidencia:
            encontradas.append(coincidencia.group(1))
    return encontradas


def parsear(version: str) -> tuple[int, int, int] | None:
    if not SEMVER.fullmatch(version):
        return None
    mayor, menor, parche = (int(parte) for parte in version.split("."))
    return mayor, menor, parche


def saltos_validos(actual: tuple[int, int, int]) -> dict[str, tuple[int, int, int]]:
    mayor, menor, parche = actual
    return {
        "major": (mayor + 1, 0, 0),
        "minor": (mayor, menor + 1, 0),
        "patch": (mayor, menor, parche + 1),
    }


def formato(version: tuple[int, int, int]) -> str:
    return ".".join(str(parte) for parte in version)


def texto_base(sha: str, relativo: str) -> str | None:
    resultado = subprocess.run(
        ["git", "show", f"{sha}:{relativo}"],
        cwd=RAIZ,
        check=False,
        capture_output=True,
    )
    if resultado.returncode != 0:
        return None
    return resultado.stdout.decode("utf-8")


def revisar_par(relativo: str, nuevo: str, anterior: str | None, fallos: list[str]) -> None:
    encontradas = versiones_de(nuevo)
    if len(encontradas) != 1:
        fallos.append(f"{relativo}: tiene que haber exactamente un @version")
        return
    destino = parsear(encontradas[0])
    if destino is None:
        fallos.append(f"{relativo}: @version {encontradas[0]} no es major.minor.patch")
        return
    if CONSTANTE.findall(nuevo) != [encontradas[0]]:
        fallos.append(
            f"{relativo}: VERSION_DEL_SCRIPT tiene que ser igual que @version ({encontradas[0]})"
        )
        return
    if anterior is None:
        print(f"{relativo}: archivo nuevo, versión {encontradas[0]}")
        return
    previas = versiones_de(anterior)
    if len(previas) != 1:
        fallos.append(f"{relativo}: en la base no hay un único @version")
        return
    origen = parsear(previas[0])
    if origen is None:
        fallos.append(f"{relativo}: la versión de la base no es major.minor.patch ({previas[0]})")
        return
    if destino == origen:
        print(f"{relativo}: la versión sigue en {formato(origen)}")
        return
    validos = saltos_validos(origen)
    for nombre, candidato in validos.items():
        if destino == candidato:
            print(f"{relativo}: sube un {nombre}, de {formato(origen)} a {formato(destino)}")
            return
    opciones = ", ".join(formato(candidato) for candidato in validos.values())
    fallos.append(
        f"{relativo}: {formato(origen)} solo puede pasar a {opciones}. "
        f"Llegó {formato(destino)}."
    )


def main() -> int:
    sha = os.environ.get("BASE_SHA", "").strip()
    if not sha:
        print("Falta BASE_SHA")
        return 1
    fallos: list[str] = []
    scripts = sorted(
        ruta
        for ruta in RAIZ.rglob("*.user.js")
        if ".git" not in ruta.relative_to(RAIZ).parts
    )
    if not scripts:
        fallos.append("No hay ningún .user.js que comparar")
    for ruta in scripts:
        relativo = ruta.relative_to(RAIZ).as_posix()
        revisar_par(relativo, ruta.read_text(encoding="utf-8"), texto_base(sha, relativo), fallos)
    if fallos:
        print("Versión: rechazada")
        for fallo in fallos:
            print(f"- {fallo}")
        return 1
    print("Versión: aceptada")
    return 0


if __name__ == "__main__":
    sys.exit(main())

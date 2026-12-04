# -*- coding: utf-8 -*-
"""Decide si una pull request ya tiene el verde que exige el repositorio.

Cavitedev puede fusionar la suya sin otro visto bueno. Quien está fuera de
la organización necesita el verde de Cavitedev o de un miembro. El resto de
miembros se aprueban entre ellos: el autor no cuenta.
"""

from __future__ import annotations

import json
import os
import sys
import urllib.request

EXENTO = "cavitedev"
PUEDEN_APROBAR = {"OWNER", "MEMBER"}
API = "https://api.github.com"


def pedir(url: str, token: str):
    peticion = urllib.request.Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "Authorization": f"Bearer {token}",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "bettersim-revision",
        },
    )
    with urllib.request.urlopen(peticion) as respuesta:
        cuerpo = json.load(respuesta)
        return cuerpo, respuesta.headers.get("Link")


def siguiente(enlace: str | None) -> str | None:
    if not enlace:
        return None
    for parte in enlace.split(","):
        if 'rel="next"' in parte:
            return parte[parte.find("<") + 1 : parte.find(">")]
    return None


def lista(url: str, token: str) -> list:
    acumulado = []
    while url:
        cuerpo, enlace = pedir(url, token)
        acumulado.extend(cuerpo)
        url = siguiente(enlace)
    return acumulado


def main() -> int:
    token = os.environ["GITHUB_TOKEN"]
    repositorio = os.environ["GITHUB_REPOSITORY"]
    numero = os.environ["PR_NUMBER"]
    base = f"{API}/repos/{repositorio}/pulls/{numero}"
    pull, _ = pedir(base, token)
    autor = pull["user"]["login"]
    if autor.casefold() == EXENTO:
        print(f"{autor} puede fusionar su propia pull request.")
        return 0

    cabeza = pull["head"]["sha"]
    ultimas = {}
    for revision in lista(f"{base}/reviews?per_page=100", token):
        if revision.get("commit_id") != cabeza:
            continue
        usuario = (revision.get("user") or {}).get("login")
        if not usuario or usuario.casefold() == autor.casefold():
            continue
        if revision.get("author_association") not in PUEDEN_APROBAR:
            continue
        previa = ultimas.get(usuario.casefold())
        momento = revision.get("submitted_at") or ""
        if previa is None or momento >= (previa.get("submitted_at") or ""):
            ultimas[usuario.casefold()] = revision

    cambios = []
    verdes = []
    for revision in ultimas.values():
        estado = revision.get("state")
        nombre = revision["user"]["login"]
        if estado == "CHANGES_REQUESTED":
            cambios.append(nombre)
        elif estado == "APPROVED":
            verdes.append(nombre)

    if cambios:
        print("Hay cambios pedidos por: " + ", ".join(sorted(cambios)))
        return 1
    if verdes:
        print("Verde de: " + ", ".join(sorted(verdes)))
        return 0

    if pull.get("author_association") in PUEDEN_APROBAR:
        print(
            f"{autor} es miembro de la organización. "
            "Tiene que aprobar la pull request otro miembro o Cavitedev."
        )
    else:
        print(
            f"{autor} está fuera de la organización. "
            "Hace falta el verde de Cavitedev o de un miembro."
        )
    return 1


if __name__ == "__main__":
    sys.exit(main())

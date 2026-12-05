# Seguridad

Este repositorio publica un userscript. Un cambio malicioso puede ejecutarse
en el navegador de quien lo instale. `main` es la única rama de publicación
y nadie escribe en ella directamente.

## Qué tiene que cumplir un cambio

- Entra por pull request contra `main`.
- El workflow `seguridad` pasa. Rechaza, entre otras cosas, `@grant` distinto
  de `none`, `@require`, una actualización que no sea el script de `main`, `eval` y `Function`,
  `fetch`, `XMLHttpRequest`, `WebSocket` y `sendBeacon`, CDNs, webhooks,
  literales ofuscados y archivos que no sean el script o su documentación.
- `version` impide que `@version` baje o salte más de un major, un minor o
  un patch.
- `riesgos` pasa Semgrep solo sobre lo que la pull request añade: ejecución
  de texto, red, secretos, cookies, `postMessage` abierto y redirecciones.
- Cavitedev puede fusionar su pull request. La de alguien de fuera necesita
  su verde o el de un miembro. Los demás miembros se aprueban entre ellos.
- Se conservan los créditos y la licencia CC BY-NC-SA 4.0.

Los workflows usan un token de solo lectura y no se ejecutan con
`pull_request_target`, así que un pull request no puede empujar a `main` ni
leer secretos del repositorio. La acción de riesgos toma las reglas de
Semgrep de `main`, no de la pull request. Un cambio en `.github/workflows`,
`.github/scripts` o `.github/semgrep` pide además el visto bueno de Cavitedev.

## Avisar de un problema

Abre un aviso privado desde la pestaña Security de este repositorio. No
pegues un userscript malicioso en un issue público ni en un pull request
como si fuera una corrección.

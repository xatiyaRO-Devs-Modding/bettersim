# Seguridad

Este repositorio publica un userscript. Un cambio malicioso puede ejecutarse
en el navegador de quien lo instale. `main` es la única rama de publicación
y nadie escribe en ella directamente.

## Qué tiene que cumplir un cambio

- Entra por pull request contra `main`.
- El workflow `seguridad` pasa. Rechaza, entre otras cosas, `@grant` distinto
  de `none`, `@require` y actualizaciones automáticas, `eval` y `Function`,
  `fetch`, `XMLHttpRequest`, `WebSocket` y `sendBeacon`, CDNs, webhooks,
  literales ofuscados y archivos que no sean el script o su documentación.
- Otra persona, distinta de quien subió el último commit, aprueba el pull
  request. El autor del código no puede aprobarse a sí mismo.
- Se conservan los créditos y la licencia CC BY-NC-SA 4.0.

El workflow usa un token de solo lectura y no se ejecuta con
`pull_request_target`, así que un pull request no puede empujar a `main` ni
leer secretos del repositorio.

## Avisar de un problema

Abre un aviso privado desde la pestaña Security de este repositorio. No
pegues un userscript malicioso en un issue público ni en un pull request
como si fuera una corrección.

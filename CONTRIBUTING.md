# Cómo se cambia BetterSim

El desarrollo es trunk-based. `main` es el tronco y también lo que se
instala. No hay rama `develop`.

1. Crea una rama corta desde `main` actualizado, por ejemplo
   `fix/aqua-shield` o `docs/instalacion`.
2. Haz un solo cambio. Si el userscript cambia de comportamiento, sube
   `@version`, el comentario numerado del encabezado y el Cavi Changelog.
3. Abre un pull request hacia `main`.
4. Espera a que queden en verde `seguridad / userscript`, `version / version`,
   `riesgos / riesgos` y `revision / revision`.
5. El verde depende de quién abre la pull request:
   - Cavitedev puede fusionar la suya.
   - Si la abre alguien de fuera de la organización, hace falta el verde de
     Cavitedev o de un miembro.
   - El resto de miembros se aprueban entre ellos. Quien sube el último
     commit no puede aprobar el suyo.
6. Se fusiona con squash y GitHub borra la rama.

`@version` se queda igual o sube un solo salto: un major (`1.2.3` → `2.0.0`),
un minor (`1.2.3` → `1.3.0`) o un patch (`1.2.3` → `1.2.4`).

No se aceptan pushes directos, force-push ni borrar `main`. Cavitedev puede
fusionar una pull request sin el visto bueno de otra persona, pero no puede
saltarse las acciones ni escribir en `main` directamente.

Los nombres de los autores que ya están en el script se quedan. Una
modificación no puede quitar el crédito de Cavi ni el de ROratorio, Doddler,
Gandi, Triper, Kurimet y XatiyaRO.

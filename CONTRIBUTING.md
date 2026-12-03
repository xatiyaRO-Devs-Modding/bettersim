# Cómo se cambia BetterSim

El desarrollo es trunk-based. `main` es el tronco y también lo que se
instala. No hay rama `develop`.

1. Crea una rama corta desde `main` actualizado, por ejemplo
   `fix/aqua-shield` o `docs/instalacion`.
2. Haz un solo cambio. Si el userscript cambia de comportamiento, sube
   `@version`, el comentario numerado del encabezado y el Cavi Changelog.
3. Abre un pull request hacia `main`.
4. Espera a que `seguridad / userscript` quede en verde.
5. Alguien que no haya subido el último commit lo aprueba.
6. Se fusiona con squash y GitHub borra la rama.

No se aceptan pushes directos, force-push ni borrar `main`. Quien tenga
permiso de administrador también pasa por el pull request.

Los nombres de los autores que ya están en el script se quedan. Una
modificación no puede quitar el crédito de Cavi ni el de ROratorio, Doddler,
Gandi, Triper, Kurimet y XatiyaRO.

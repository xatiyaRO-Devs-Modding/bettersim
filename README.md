# XatiyaRO BetterSim

Userscript para el simulador de [XatiyaRO](https://xatiyaro.net/sim/). Añade
monstruos, equipo, costumes y encantamientos, y corrige fórmulas para
acercarlas al servidor. Se instala en Tampermonkey y parchea la página del
simulador. No sustituye a la calculadora.

## Licencia

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
(Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional).

Puedes usarlo, leerlo, copiarlo y modificarlo. El uso comercial no está
permitido. Hay que conservar el nombre de este aporte y el de quienes
vinieron antes, indicar qué cambiaste y publicar las modificaciones con la
misma licencia.

Créditos que hay que mantener:

- Cavi, por las mejoras de BetterSim.
- ROratorio, Doddler, Gandi, Triper, Kurimet y XatiyaRO, por la calculadora
  y el trabajo previo.

El simulador de xatiyaro.net, rocalc.com y ROratorio tiene sus propios
derechos. Esta licencia cubre solo este userscript.

## Instalación

1. Instala [Tampermonkey](https://www.tampermonkey.net/).
2. Abre `xatiyaroBetterSim.user.js` en este repositorio y confirma la
   instalación.
3. Entra en https://xatiyaro.net/sim/.

El script no trae `@downloadURL`. Una actualización se instala otra vez
desde `main`, después de pasar la revisión. Así nadie puede apuntar el
auto-update a otro servidor desde un pull request.

## Cómo se desarrolla

`main` está protegida. El trabajo entra por pull requests cortos, uno por
cambio, y se fusiona con squash. El detalle está en
[CONTRIBUTING.md](CONTRIBUTING.md).

Antes de fusionar, GitHub Actions ejecuta
[`.github/scripts/revisar_script.py`](.github/scripts/revisar_script.py),
comprueba que `@version` no salte más de un nivel y pasa Semgrep sobre el
diff. Ese control rechaza privilegios de Tampermonkey, carga de código
remoto, canales para sacar datos del navegador, ofuscación y tipos de
archivo que este repositorio no publica. Cavitedev puede fusionar su propia
pull request. La de alguien de fuera necesita su verde o el de un miembro, y
los demás miembros se aprueban entre ellos.

Eso frena el patrón habitual de un userscript malicioso. No sustituye la
lectura del cambio: una fórmula retocada con mala intención puede estar
escrita en JavaScript normal y pasar el control automático.

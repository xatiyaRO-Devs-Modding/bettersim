import { test, expect } from "./helpers/test.mjs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

// Replay kihop1.rrf: Soul Linker sin arma, Kihop (Fighting Chant) 5, contra Ant Egg.
// nekokio entra en la party a los 9,3 s y sale a los 21 s. Con dos en el mapa el ATK
// sube un 20% una sola vez; el +100 de Sprint no se multiplica.
const CASOS = [
  {
    nombre: "1 miembro",
    dano: 124,
    url: "https://www.xatiyaro.net/sim/#WzEnNDMsNS45OSksNDIsOTEsOTEsMi4xISk0MioyNDMnMjY4LDMwNSoyNzkqMzExKjMxNyozMjYnMzI2LSkuMSw1LDEpISEhISEhISEhISEhKjEpNCEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISgpKTIsMTIsNikwIS0oXSEtLSowJywuKCcwKScxKigsLSgoKC4wLAEuLSopKCchXw==",
  },
  {
    nombre: "2 miembros",
    dano: 129,
    url: "https://www.xatiyaro.net/sim/#WzEnNDMsNS45OSksNDIsOTEsOTEsMi4xISk0MioyNDMnMjY4LDMwNSoyNzkqMzExKjMxNyozMjYnMzI2LSkuMSw1LDIpISEhISEhISEhISEhKjEpNCEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISgpKTIsMTIsNikwIS0oXSEtLSowJywuKCcwKScxKigsLSgoKC4wLAEuLSopKCchXw==",
  },
  {
    nombre: "1 miembro, con Blessing",
    dano: 136,
    url: "https://www.xatiyaro.net/sim/#WyopNDMsNSk5OUEqNC45KjkqMikqIS0tMTQyJzI0M0EyNjgsMzA1JzI3OSczMTEnMzE3JzMyNkEzMjYnLSlCKSo1LCopKiFCQigoKCgoKCgoISpCNCwoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgtKikyLjIuNiwxLjIoLTBdIS0tLSknQSkoISEpMCwqMSwtMCcuMixBLClCKTEBQkEuLSopKCchXw==",
  },
  {
    nombre: "2 miembros, con Blessing",
    dano: 143,
    url: "https://www.xatiyaro.net/sim/#WyopNDMsNSk5OUEqNC45KjkqMikqIS0tMTQyJzI0M0EyNjgsMzA1JzI3OSczMTEnMzE3JzMyNkEzMjYnLSlCKSo1LC4pKiFCQigoKCgoKCgoISpCNCwoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgtKikyLjIuNiwxLjIoLTBdIS0tLSknQSkoISEpMCwqMSwtMCcuMixBLClCKTEBQkEuLSopKCchXw==",
  },
];

test.describe("Fighting Chant según la party en el mapa", () => {
  for (const { nombre, dano, url } of CASOS) {
    test(`${nombre}: ${dano}`, async ({ page }) => {
      await abrirBuild(page, url);
      expect(await leerDano(page)).toMatchObject({ min: dano, avg: dano, max: dano });
    });
  }
});

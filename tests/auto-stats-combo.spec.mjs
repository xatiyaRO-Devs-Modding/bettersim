import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Soul Linker de nivel 99 con Estun + Esma, dos Isilla Card y Deviruchi.
const LINKER =
  "#WzEqNDNHKDk5KkE1NU03OEg5TTZITDYzMiFKMzAyNCg0NDEyLDgsMzAyNThCNDEyLjY4LjEzQTQzOTdILjMyMkI0MDlCLjA3MCg0MDk1RC40OTVCMDk3REZGKjMzRUlBNS5EIUo1KSkpKSpJSUlJSTEwKSooM1AxMDlKMTQ0MTc3NDREMDU5MiFDQyooOTc0REt+NTk2JykpKSkpKSlKKE5DLS0tLS0tS0MpKSkpKSkpKSkpKSkpKSkpKSkpKSkhUEpBMTJCNUdBMTguKDIzRTkwMCFMKjMwMzFBMzAyNjYqNTU2NDNHNTY0M09PKk5dIUVOTiwpISEhSiwoLSxmYWxzZS4sMkExLEIsNEN+MCd+MCdELDdFKigoKEYuODUyKDQwNjRHLDVILDlJMShKISpLLDBMLDFNLEFOKDBPQjgxMlAhIUUxAVBPTk1MS0pJSEdGRURDQkEuLSopKCFf";
const ISILLA = 4412 << 4;
const PROMEDIO = (900000 + 1109) << 4;

// El máximo de cada caso, de medir uno a uno los repartos con INT de 93 a 99,
// toda la AGI y el resto de los puntos en DEX.
for (const [nombre, efectos, dps] of [
  ["sin efectos temporales", [0, 0], 6391.5],
  ["con Isilla Card", [ISILLA, 0], 6993.83],
  ["con Deviruchi promediado", [PROMEDIO, 0], 6525.1],
  ["con Isilla Card y Deviruchi promediado", [PROMEDIO, ISILLA], 7111.89],
]) {
  test(`Estun + Esma llega al mayor DPS ${nombre}`, async ({ page }) => {
    await abrirBuild(page, LINKER);
    await page.evaluate((elegidos) => {
      window.n_A_Buf8.splice(8, 2, ...elegidos);
      window.calc();
    }, efectos);
    await page.locator("#XRO_AutoPanel .subheader").click();
    await page.locator("#XRO_AutoStats").click();
    await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
      timeout: 60_000,
    });
    const fin = await page.evaluate(() => ({
      dps: Number(document.getElementById("AveSecondATK").textContent),
      efectos: window.n_A_Buf8.slice(8, 10).map(Number),
    }));
    expect(fin.dps).toBeGreaterThanOrEqual(dps);
    expect(fin.efectos).toEqual(efectos);
  });
}

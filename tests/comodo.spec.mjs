import { test, expect } from "./helpers/test.mjs";
import { leerCodigoBetterSim, leerDano } from "./helpers/sim.mjs";

// Replay comodo2.rrf: High Wizard con Aion Staff, Storm Gust 10 contra Comodo.
// Sin Mystical Amplification: 419 golpes entre 3221 y 4538. Con él: 4841 a 6824.
const SIN_AMPLIFICATION = "https://www.xatiyaro.net/sim/#WykoMkY3KEkoKTIsKUlJKSlBMjAyOCw2SkohLDE4NzJDSEQyNUMyNjgsREYoKDE1MDYpNDQwQUgyMDcwKDQwOUZIMjQ5NUIzNzgsLS00JycnJycnJycnIUUxMykxKCk2MTcnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJydFKUcsMUEzRjFBMUhHIUVEMzEpRDI2NixEMjk0LjMuM0I4OThCOEcuKTQ4STQ4OThdIUUqKjAnISEoMCwpMUUoKCgtNCwyODUyKDQwNi4sNTU2NEE5LEIsNEM4QjRHLEQzMEUsKkY1LEcxMkg3LEk5QUpCMzQ1AUpJSEdGRURDQkEuLSopKCchXw==";
const CON_AMPLIFICATION = "https://www.xatiyaro.net/sim/#WzFDQjUsNzBEQylCKUREKSksOUIwMjgsNkhIISk4NzJGLDcuMjVGQjY4LjUoKTUwNjEqNDA5LDdCMDcwMCowOTUsN0I0OTUqMzc4Ki0tR0cpMCcnJycnJycnJ0cpMzEpMCksNjE3JycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnKEMpKTIpOSwzNSk5KTcpMiEoQy4zMTEuMjY2LjI5NEEzQTNFOCo4MTJBMUU5RThdIUdHKCchIShDQyksMSosNC1CODUyMCowNjQuLDMwQSw1NTY0QiwyQywwRCw5OUUqODlGOCo0MTJHKChIKjM0NQFIR0ZFRENCQS4tKikoJyFf";

// El script entra en document-start, como con Tampermonkey, y el enlace va en la
// barra desde el principio.
async function abrirEnlace(page, url) {
  await page.addInitScript({ content: leerCodigoBetterSim() });
  await page.goto(url);
  await page.waitForFunction(
    () => !!document.getElementById("XRO_Costume_middle"),
    null,
    { timeout: 90_000 },
  );
}

const enemigo = (page) =>
  page.evaluate(() => {
    const select = document.forms.calcForm.B_Enemy;
    return select.options[select.selectedIndex]?.text;
  });

// PROVISIONAL (puntos 85 y 86). Son los extremos de la fórmula con la que
// cuadran uno a uno todos los golpes de los replays.
const SOLO_VISOR = "https://www.xatiyaro.net/sim/#WzEsKDI1LDcoOUYoMUItLDlGOTktLSw5QjAyOCw2R0chLTg3MkQsNywzMDI1REI2OCwzMDUsKCgxNTA2MSk0MEY3QjA3MCg0MDk1LDdCNDk1KTM3OCkuLicnJycnJycnJ0UxMzEtKDEsNjE3JycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnLCoxLTItRjM1LTktNy0yRSgoMzAyOTRBM0EzQzgpODEyQTFDOUM4XUUqKjAnISEoMCwpLDQqKCgoLSwxLkI4NTIoNDA2NEEsNTU2NEIsMkMpODlEOCk0MTJFISwqRjksRykzNDUBR0ZFRENCQS4tKikoJyFf";
const SIN_DISFRAZ = "https://www.xatiyaro.net/sim/#WzEuQTUsNzBDRkEoQ0MoLiw5QTAyOCw2R0dCJycoODcyRSw3LDMwMjVFQTY4LDMwNScoNTA2MSk0MDksN0EwNzAwKTA5NSw3QTQ5NSkzNzgpKiohISEhISEhISEhISFGMzEoMCgsNjE3ISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhJ0YoMig5LDM1KDkoNygyIS0zLTNEOCk4MTItMUQ5RDhdIUJCQi5GLDEpLDQqQTg1MjApMDY0LSw1NTY0LiwwQSwyQicnJ0MsOTlEKTg5RTgpNDEyRi4oRykzNDUBR0ZFRENCQS4tKikoJyFf";
const SIN_MANTO = "https://www.xatiyaro.net/sim/#WzEoMjUsNzBDKDFCLUNDLSg5QjAyOCw2RkZBJyctODcyRSw3LDMwMjVFQjY4LDMwNSctNTA2MSk0MDksNywzMTEnQjQ5NSkzNzgpKiohISEhISEhISEhISEoMTMxLTAtLDYxNyEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIScoMSw2LThCNCw4LTEsNiEsLjMsLjNEOCguMUQ5RDhdIUFBQSgwKCwwLCksNCpCODUyMCkwNjQtLDEuNTU2NEEnJydCLDJDLDk5RCk4OUU4KTQxMkYpMzQ1AUZFRENCQS4tKikoJyFf";

for (const [nombre, url, min, max] of [
  ["Visor y Scarf, sin Amplification", SIN_AMPLIFICATION, 3214, 4538],
  ["Visor y Scarf, con Amplification", CON_AMPLIFICATION, 4841, 6826],
  ["solo Visor (comodo6)", SOLO_VISOR, 3062, 4323],
  ["sin disfraces (comodo8)", SIN_DISFRAZ, 2917, 4118],
  ["sin capa (comodo9)", SIN_MANTO, 2544, 3635],
]) {
  test(`Storm Gust contra Comodo, ${nombre}`, async ({ page }) => {
    await abrirEnlace(page, url);
    expect(await enemigo(page)).toBe("Comodo");
    expect(await leerDano(page)).toMatchObject({ min, max });
  });
}

test("el enlace carga Comodo aunque el simulador tarde en bajar", async ({ page }) => {
  // Los scripts llegan 12 s después de pedir el primero.
  let red;
  await page.route(/xatiyaro\.net\/.*\.js/, async (route) => {
    red ??= new Promise((resolve) => setTimeout(resolve, 12_000));
    await red;
    await route.fallback();
  });
  await abrirEnlace(page, CON_AMPLIFICATION);
  expect(await enemigo(page)).toBe("Comodo");
});

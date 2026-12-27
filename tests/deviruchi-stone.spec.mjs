import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import {
  esperarBetterSimListo,
  leerCodigoBetterSim,
  leerDano,
} from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(
    new URL("./fixtures/deviruchi-stone.json", import.meta.url),
    "utf8",
  ),
);

// Enlaces de `rrf sim`: el bono temporal del Deviruchi va en la casilla 229 y
// Stone en la 262. Se abren como en el navegador, con el hash en la barra.
for (const caso of fixture.casos) {
  test(`${caso.segundo} s, Beast Strafing contra ${caso.monstruo}: ${caso.nombre} (${fixture.replay})`, async ({
    page,
  }) => {
    await page.addInitScript({ content: leerCodigoBetterSim() });
    await page.goto(caso.url, { waitUntil: "load", timeout: 90_000 });
    await esperarBetterSimListo(page);
    await expect
      .poll(() => page.evaluate(() => window.n_B?.[1]))
      .toBe(caso.monstruo);

    const estado = await page.evaluate(() => ({
      bono: Number(window.n_A_Buf8[8]),
      stone: Number(window.n_B_IJYOU[9]),
    }));
    expect(estado).toEqual({
      bono: caso.bono ? 17744 : 0,
      stone: caso.stone ? 1 : 0,
    });

    const dano = await leerDano(page);
    expect(caso.golpe).toBeGreaterThanOrEqual(dano.min);
    expect(caso.golpe).toBeLessThanOrEqual(dano.max);
  });
}

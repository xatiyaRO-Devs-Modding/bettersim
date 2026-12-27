import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(
    new URL("./fixtures/arco-dos-flechas.json", import.meta.url),
    "utf8",
  ),
);

// El refine y Beast Bane entran una vez en las dos flechas. Si el sim los
// duplica, parte de los golpes de la replay queda por debajo del mínimo.
for (const [indice, caso] of fixture.casos.entries()) {
  test(`${indice + 1}: ${caso.skill} contra ${caso.monstruo} (${fixture.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[1])).toBe(caso.monstruo);
    for (const golpe of caso.golpes) {
      expect(golpe).toBeGreaterThanOrEqual(dano.min);
      expect(golpe).toBeLessThanOrEqual(dano.max);
    }
    expect(dano.innStr[2]).toBe(
      `${dano.max} (${Math.floor(dano.max / 2)} x 2 hits)`,
    );
  });
}

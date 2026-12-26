import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/asura.json", import.meta.url), "utf8"),
);

// min y max salen de battle_calc_base_damage2: (batk + arma + over-refine) × ATK%,
// por el ratio de SP, +1000, Demon Bane y cartas. El golpe es el de la replay.
for (const caso of fixture.casos) {
  test(`${caso.id}: ${caso.caso} (${caso.replay})`, async ({ page }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[0])).toBe(caso.monstruo);
    expect({ min: dano.min, max: dano.max }).toEqual({
      min: caso.min,
      max: caso.max,
    });
    expect(caso.golpe).toBeGreaterThanOrEqual(dano.min);
    expect(caso.golpe).toBeLessThanOrEqual(dano.max);
  });
}

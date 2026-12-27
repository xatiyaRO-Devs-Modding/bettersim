import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(
    new URL("./fixtures/doble-strafe-defensa.json", import.meta.url),
    "utf8",
  ),
);

// Double Strafe junta las dos flechas antes de la DEF: la VIT se resta una vez
// y se redondea una vez. "golpes" es el mínimo y el máximo de la replay; en los
// casos "exacto" salieron los dos extremos posibles.
for (const [indice, caso] of casos.entries()) {
  test(`${indice + 1}: Double Strafe contra ${caso.monstruo} (${caso.replay}, ${caso.numGolpes} golpes)`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[1])).toBe(caso.monstruo);
    const min = Math.min(...caso.golpes);
    const max = Math.max(...caso.golpes);
    if (caso.exacto) {
      expect([dano.min, dano.max]).toEqual([min, max]);
    } else {
      expect(min).toBeGreaterThanOrEqual(dano.min);
      expect(max).toBeLessThanOrEqual(dano.max);
    }
  });
}

import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(
    new URL("./fixtures/beast-bane-str.json", import.meta.url),
    "utf8",
  ),
);

// Con el espíritu de Hunter, Beast Bane suma la STR base, no la total. Los
// ataques de un golpe lo aíslan; en Double Strafe y Beast Strafing se junta con
// la defensa aplicada una vez.
for (const [indice, caso] of casos.entries()) {
  test(`${indice + 1}: ${caso.skill} contra ${caso.monstruo} (${caso.replay}, ${caso.numGolpes} golpes)`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[1])).toBe(caso.monstruo);
    expect(
      await page.evaluate(
        () => window.SkillSearch(390) > 0 && window.n_A_STR > window.n_A_BaseSTR,
      ),
    ).toBe(true);
    expect(caso.min).toBeGreaterThanOrEqual(dano.min);
    expect(caso.max).toBeLessThanOrEqual(dano.max);
  });
}

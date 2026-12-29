import fs from "node:fs";
import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Assassin Cross con katar de los casos de daño.
const { urlBase } = JSON.parse(
  fs.readFileSync(new URL("./fixtures/builds.json", import.meta.url), "utf8"),
);

test("Enchant Deadly Poison no da el ASPD de la Berserk Potion", async ({ page }) => {
  await abrirBuild(page, urlBase);
  const aspd = await page.evaluate(() => {
    const original = window.SkillSearch;
    const medir = (edp, pocion) => {
      window.SkillSearch = function (id, ...resto) {
        return Number(id) === 266 ? edp : original.call(this, id, ...resto);
      };
      // El desplegable solo existe con su sección abierta.
      const desplegable = document.forms.calcForm.A_SpeedPOT;
      if (desplegable) {
        desplegable.value = String(pocion);
      }
      window.n_A_Buf7[35] = pocion;
      window.calc();
      return Number(document.getElementById("A_ASPD").textContent);
    };
    try {
      return {
        sinNada: medir(0, 0),
        conEdp: medir(5, 0),
        conPocion: medir(0, 3),
        conAmbos: medir(5, 3),
      };
    } finally {
      window.SkillSearch = original;
    }
  });
  expect(aspd.conEdp).toBe(aspd.sinNada);
  expect(aspd.conPocion).toBeGreaterThan(aspd.sinNada);
  expect(aspd.conAmbos).toBe(aspd.conPocion);
});

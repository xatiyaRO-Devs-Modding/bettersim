import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

// Build de Sonic Blow: BetterSim recalcula su daño después de que el sim haya
// escrito los golpes para matar.
const { urlBase } = JSON.parse(
  fs.readFileSync(new URL("./fixtures/builds.json", import.meta.url), "utf8"),
);

test("los golpes para matar salen del daño que se muestra", async ({ page }) => {
  await abrirBuild(page, urlBase);

  const { revisados, fallos } = await page.evaluate(() => {
    const select = document.forms.calcForm.B_Enemy;
    const texto = (id) => document.getElementById(id).textContent.trim();
    const fallos = [];
    let revisados = 0;
    // 553 = Exor F2 Masquerade, el del informe.
    const ids = ["553", ...[...select.options].slice(0, 150).map((o) => o.value)];
    for (const id of ids) {
      select.value = id;
      window.Bskill();
      window.calc();
      const hp = Number(window.n_B[6]);
      const [min, avg, max] = window.w_DMG.map(Number);
      if (window.w_HIT_HYOUJI < 100 || !(min > 0)) continue;
      const golpes = (dano) => Math.ceil(hp / dano);
      if (golpes(min) >= 10000) continue;
      revisados += 1;
      const visto = [
        texto("MinATKnum"),
        texto("AveATKnum"),
        texto("MaxATKnum"),
        texto("AveSecondATK"),
        texto("AtkBaseExp"),
      ];
      const esperado = [
        String(golpes(max)),
        String(golpes(avg)),
        String(golpes(min)),
        String(Math.round((100 / window.wDelay) * avg) / 100),
        // En PvP el sim deja la EXP en blanco.
        Number(window.PvP) ? "" : `${Math.round(window.n_B[16] / golpes(avg))} exp`,
      ];
      if (visto.join("|") !== esperado.join("|")) {
        fallos.push({ id, hp, min, avg, max, visto, esperado });
      }
    }
    return { revisados, fallos };
  });

  expect(revisados).toBeGreaterThan(20);
  expect(fallos.slice(0, 5)).toEqual([]);
});

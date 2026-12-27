import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import {
  esperarBetterSimListo,
  leerCodigoBetterSim,
  leerDano,
} from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(
    new URL("./fixtures/caramelo-flechas-stone.json", import.meta.url),
    "utf8",
  ),
);

// Se abre como en el navegador, con el hash en la barra: así entra también el
// bono temporal del Deviruchi.
async function abrirEnlace(page, caso) {
  await page.addInitScript({ content: leerCodigoBetterSim() });
  await page.goto(caso.url, { waitUntil: "load", timeout: 90_000 });
  await esperarBetterSimListo(page);
  await expect
    .poll(() => page.evaluate(() => window.n_B?.[1]))
    .toBe(caso.monstruo);
}

// Golpes de cornus3.rrf y cornus4.rrf que el sim dejaba fuera:
// - caramelo: la DEX de Witch's Candy contaba para Improve Concentration.
// - orden: las dos flechas se sumaban después de True Sight y del bono de skill.
// - stone: la DEF se partía hacia arriba y la VIT también se partía.
for (const [indice, caso] of casos.entries()) {
  test(`${indice + 1}: ${caso.motivo}, ${caso.skill} contra ${caso.monstruo} (${caso.replay}, ${caso.min}-${caso.max})`, async ({
    page,
  }) => {
    await abrirEnlace(page, caso);

    if (caso.critico) {
      const critico = await page.evaluate(() => [
        Math.floor(window.n_A_CriATK[0]),
        Math.floor(window.n_A_CriATK[2]),
      ]);
      expect(critico).toEqual([caso.min, caso.max]);
      return;
    }
    if (caso.stone) {
      // Luciola Vespa: DEF 29 y VIT 30.
      expect(
        await page.evaluate(() => [window.n_B[14], ...window.n_B_DEF2]),
      ).toEqual([14, 30, 30, 30]);
    }
    const dano = await leerDano(page);
    expect(caso.min).toBeGreaterThanOrEqual(dano.min);
    expect(caso.max).toBeLessThanOrEqual(dano.max);
  });
}

test("Quitar Stone devuelve la DEF y la VIT del monstruo", async ({ page }) => {
  await abrirEnlace(page, casos.find((caso) => caso.stone));
  const defensas = await page.evaluate(() => {
    const leer = () => {
      window.calc();
      return [window.n_B[14], window.n_B[23], window.n_B[3]];
    };
    const poner = (indice, activo) => {
      window.n_B_IJYOU[indice] = activo;
      const control = document.forms.calcForm[`B_IJYOU${indice}`];
      if (control) {
        control.checked = activo;
      }
      window.ClickB_Enemy();
    };
    const conStone = leer();
    poner(9, false);
    const sin = leer();
    poner(4, true);
    const conFrozen = leer();
    return { conStone, sin, conFrozen };
  });
  expect(defensas).toEqual({
    conStone: [14, 30, 21],
    sin: [29, 30, 41],
    conFrozen: [14, 30, 11],
  });
});

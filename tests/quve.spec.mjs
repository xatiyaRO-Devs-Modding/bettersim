import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/quve.json", import.meta.url), "utf8"),
);

// Datos de @mi 1508: raza, elemento, tamaño, nivel, HP, VIT, AGI, INT, DEX, LUK,
// ATK, DEF, MDEF y exp. Flee y hit llevan el +20 y +75 del sim.
test("Quve lleva los datos del servidor", async ({ page }) => {
  await abrirBuild(page, fixture.estin[0].url);
  const quve = await page.evaluate(() => {
    const filas = window.Monster.m_Monster.filter((m) => m?.[1] === "Quve");
    return { filas, elegido: window.n_B[0] };
  });
  expect(quve.filas).toHaveLength(1);
  const [m] = quve.filas;
  // Los enlaces guardan el id: no puede cambiar.
  expect(m[0]).toBe(325);
  expect(quve.elegido).toBe(325);
  expect([...m.slice(2, 18), m[21], m[22]]).toEqual([
    1, 91, 0, 40, 4559, 24, 61, 19, 37, 24, 299, 469, 12, 12, 4140, 3060, 121, 152,
  ]);
});

// Estin solo hace daño completo en Small. Con el tamaño antiguo salía 1.
for (const [i, caso] of fixture.estin.entries()) {
  test(`Estin contra Quve, build ${i + 1}: ${caso.min}~${caso.max} (${caso.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);
    expect(dano.min).toBeLessThanOrEqual(caso.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.max);
  });
}

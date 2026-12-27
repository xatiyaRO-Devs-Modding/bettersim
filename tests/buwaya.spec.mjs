import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(new URL("./fixtures/buwaya.json", import.meta.url), "utf8"),
);

// @mi 2319, 1721 y 2330: raza, elemento, tamaño, nivel, HP, VIT, AGI, INT, DEX, LUK,
// ATK, DEF y MDEF, y luego flee y hit con el +20 y +75 del sim.
const MI = {
  Buwaya: [9, 14, 2, 108, 10950303, 90, 201, 346, 310, 66, 60841, 62256, 80, 10, 329, 493],
  "Buwaya's Egg": [0, 3, 0, 100, 200000, 1, 1, 1, 1, 1, 1, 1, 90, 90, 121, 176],
  "Buwaya's Slave (dragoncito)": [9, 21, 0, 100, 300157, 110, 140, 128, 153, 61, 15000, 16183, 60, 0, 260, 328],
};

test("Buwaya, su Egg y su Slave llevan los datos de @mi", async ({ page }) => {
  await abrirBuild(page, "#");
  const filas = await page.evaluate(() => window.Monster.m_Monster.filter(Boolean));
  for (const [nombre, datos] of Object.entries(MI)) {
    const m = filas.find((fila) => fila[1] === nombre);
    expect([...m.slice(2, 16), m[21], m[22]], nombre).toEqual(datos);
  }
});

for (const caso of casos) {
  test(`${caso.skill} contra ${caso.monstruo}: ${caso.min}~${caso.max} (${caso.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);
    expect(dano.min).toBeLessThanOrEqual(caso.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.max);
  });
}

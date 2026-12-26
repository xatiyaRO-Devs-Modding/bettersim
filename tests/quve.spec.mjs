import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(new URL("./fixtures/halloween.json", import.meta.url), "utf8"),
);

// id del sim: nombre, HP y nombre del monstruo normal. Los enlaces guardan el id: no puede cambiar.
// El HP es el de los replays de Halloween de 2026.
const HALLOWEEN = {
  596: ["Lord of the Dead (halloween)", 1810149],
  597: ["Loli Ruri (halloween)", 140820],
  598: ["Quve (halloween)", 27354],
  599: ["Lude (halloween)", 19284],
  600: ["Disguise (halloween)", 45258],
  601: ["Dullahan (halloween)", 74622],
  602: ["Bloody Murderer (halloween)", 165126],
  603: ["Hylozoist (halloween)", 43116],
  604: ["Gibbet (halloween)", 41046],
};

test("Quve normal y monstruos de Halloween", async ({ page }) => {
  await abrirBuild(page, casos[0].url);
  const filas = await page.evaluate(() => window.Monster.m_Monster.filter(Boolean));
  // Datos de @mi 1508: raza, elemento, tamaño, nivel, HP, VIT, AGI, INT, DEX, LUK,
  // ATK, DEF, MDEF y exp. Flee y hit llevan el +20 y +75 del sim.
  const m = filas.find((fila) => fila[1] === "Quve");
  expect(m[0]).toBe(325);
  expect([...m.slice(2, 18), m[21], m[22]]).toEqual([
    1, 91, 0, 40, 4559, 24, 61, 19, 37, 24, 299, 469, 12, 12, 4140, 3060, 121, 152,
  ]);
  for (const [id, [nombre, hp]] of Object.entries(HALLOWEEN)) {
    const fila = filas.find((f) => f[0] === Number(id));
    expect([fila[1], fila[6]]).toEqual([nombre, hp]);
    const normal = nombre.replace(" (halloween)", "");
    expect(filas.filter((f) => f[1] === normal), normal).toHaveLength(1);
  }
  expect(filas.filter((f) => f[1].startsWith("Halloween "))).toHaveLength(0);
});

for (const caso of casos) {
  test(`${caso.skill} contra ${caso.monstruo}: ${caso.min}~${caso.max} (${caso.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    expect(await page.evaluate(() => window.n_B[1])).toBe(caso.monstruo);
    const dano = await leerDano(page);
    expect(dano.min).toBeLessThanOrEqual(caso.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.max);
  });
}

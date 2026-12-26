import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Datos de @mi 1922 a 1925: raza, elemento, tamaño, nivel, HP, VIT, AGI, INT,
// DEX, LUK, ATK, DEF y MDEF. Flee y hit llevan el +20 y +75 del sim.
const SLAVES = {
  "Slave Incarnation (Angel)": [8, 71, 2, 97, 1200000, 30, 152, 180, 186, 70, 16000, 16001, 20, 35, 269, 358],
  "Slave Incarnation (Golem)": [6, 73, 1, 97, 1200000, 20, 83, 10, 166, 50, 16000, 16001, 20, 5, 200, 338],
  "Slave Incarnation (Human)": [6, 93, 1, 96, 1200000, 20, 200, 60, 100, 37, 16000, 16001, 15, 37, 316, 271],
  "Slave Incarnation (Spirit)": [6, 83, 1, 98, 1200000, 30, 60, 220, 125, 20, 16000, 16001, 18, 54, 178, 298],
};

test("Dimensional Crack: suma los Slave Incarnation y conserva los del sim", async ({ page }) => {
  await abrirBuild(page, "#");
  const region = await page.evaluate(() => {
    const { m_Monster, j_Monsters } = window.Monster;
    const indice = j_Monsters.regions.indexOf("Dimensional Crack");
    return j_Monsters.regionidx2mobs[indice]
      .filter((id) => id !== "N")
      .map((id) => m_Monster[id]);
  });

  const nombres = region.map((m) => m[1]);
  expect(nombres).toContain("Satan Morroc");
  expect(nombres).toContain("Incarnation of Morroc [Angel]");
  expect(new Set(nombres).size).toBe(nombres.length);

  for (const [nombre, datos] of Object.entries(SLAVES)) {
    const m = region.find((fila) => fila[1] === nombre);
    expect([...m.slice(2, 16), m[21], m[22]], nombre).toEqual(datos);
  }
  // Los enlaces guardan el id: no puede cambiar.
  expect(Object.keys(SLAVES).map((n) => region.find((m) => m[1] === n)[0])).toEqual([618, 619, 620, 621]);
});

import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Thanatos Tower de Navidad. Los valores son los de @mi en el servidor.
// HIT y FLEE comprueban de paso AGI, DEX y nivel contra lo que muestra @mi.

// [nombre, nivel, HP, HIT, FLEE, ATK mín, ATK máx, DEF, MDEF]
const ESPERADOS = [
  ["Alice (navidad)", 72, 20000, 202, 143, 1100, 1400, 10, 10],
  ["Elder (navidad)", 74, 39172, 168, 158, 842, 1120, 55, 79],
  ["Owl Duke (navidad)", 85, 54349, 188, 135, 1430, 1820, 36, 59],
  ["Owl Baron (navidad)", 85, 95253, 209, 113, 2504, 3220, 75, 33],
  ["Mimic (navidad)", 61, 14120, 159, 194, 300, 1800, 16, 50],
  ["Rideword (navidad)", 69, 23276, 225, 152, 1168, 1608, 10, 44],
  ["Ancient Mimic (navidad)", 70, 21090, 265, 180, 1060, 3394, 28, 50],
  ["Deathword (navidad)", 75, 29440, 257, 158, 1244, 2204, 16, 50],
  ["Lady Solace (navidad)", 87, 56252, 216, 171, 2784, 2924, 29, 78],
  ["Baroness of Retribution (navidad)", 89, 87666, 261, 246, 4044, 4576, 44, 44],
  ["Mistress of Shelter (navidad)", 90, 76000, 294, 164, 3742, 3942, 30, 73],
  ["Dame of Sentinel (navidad)", 91, 99111, 280, 173, 3332, 5218, 65, 65],
  ["Maero of Thanatos (navidad)", 83, 124000, 242, 311, 4044, 4576, 29, 72],
  ["Dolor of Thanatos (navidad)", 83, 119844, 263, 182, 2784, 4184, 21, 80],
  ["Despero of Thanatos (navidad)", 88, 173332, 285, 305, 4364, 6164, 38, 39],
  ["Odium of Thanatos (navidad)", 92, 144778, 332, 160, 4200, 5600, 68, 30],
  ["Memory of Thanatos (navidad)", 99, 1782640, 305, 207, 7624, 14966, 35, 35],
  ["Plasma [Blue] (navidad)", 54, 16400, 171, 87, 600, 1400, 0, 40],
  ["Plasma [Red] (navidad)", 53, 12400, 170, 86, 600, 1400, 0, 40],
  ["Plasma [Green] (navidad)", 57, 15200, 174, 90, 600, 1400, 0, 40],
  ["Plasma [Purple] (navidad)", 59, 11800, 176, 92, 600, 1400, 0, 40],
  ["Plasma [Yellow] (navidad)", 66, 16800, 203, 99, 800, 1800, 0, 50],
];

test("Thanatos Tower (navidad) trae los monstruos de Navidad", async ({ page }) => {
  await abrirBuild(page, "#");

  const region = await page.evaluate(() => {
    const form = document.forms.calcForm;
    const opcion = [...form.ENEMY_SORT2.options].find(
      (o) => o.text === "Thanatos Tower (navidad)",
    );
    const { m_Monster: monstruos, j_Monsters } = window.Monster;
    return j_Monsters.regionidx2mobs[opcion.value]
      .filter((id) => id !== "N")
      .map((id) => {
        form.B_Enemy.add(new Option("prueba", id));
        form.B_Enemy.value = String(id);
        window.calc();
        const fila = monstruos[id];
        const base = monstruos.find((m) => m?.[1] === fila[1].replace(" (navidad)", ""));
        const n = window.n_B;
        return {
          // nombre, nivel, HP, ATK mín y máx, DEF, MDEF (lo que usa el cálculo).
          datos: [fila[1], n[5], n[6], n[12], n[13], n[14], n[15]],
          fila: { raza: fila[2], elemento: fila[3], talla: fila[4], boss: fila[19], rango: fila[20], skills: fila.slice(23) },
          base: { raza: base[2], elemento: base[3], talla: base[4], boss: base[19], rango: base[20], skills: base.slice(23) },
          hit: fila[5] + fila[10],
          flee: fila[5] + fila[8],
        };
      });
  });

  expect(
    region.map(({ datos: [nombre, nivel, hp, ...resto], hit, flee }) => [
      nombre, nivel, hp, hit, flee, ...resto,
    ]),
  ).toEqual(ESPERADOS);
  // Los mismos monstruos que la Thanatos Tower normal.
  const normales = await page.evaluate(() => {
    const { m_Monster: monstruos, j_Monsters } = window.Monster;
    const indice = j_Monsters.regions.indexOf("Thanatos Tower");
    return j_Monsters.regionidx2mobs[indice]
      .filter((id) => id !== "N")
      .map((id) => `${monstruos[id][1]} (navidad)`);
  });
  expect(region.map(({ datos }) => datos[0]).sort()).toEqual(normales.sort());
  // Raza, elemento, tamaño, tipo, rango y skills coinciden con los del normal.
  for (const { fila, base } of region) {
    expect(fila).toEqual(base);
  }
});

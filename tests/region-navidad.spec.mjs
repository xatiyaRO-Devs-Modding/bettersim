import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Región de Navidad. Los valores son los de @mi en el servidor.

// [nombre, nivel, HP, HIT, FLEE, ATK mín, ATK máx, DEF, MDEF, elemento, tamaño, LUK, EXP, Job EXP]
const ESPERADOS = [
  ["Santa Poring", 3, 69, 15, 17, 12, 16, 0, 0, 61, 1, 90, 40, 50],
  ["Christmas Jakk", 38, 3581, 113, 76, 315, 382, 5, 30, 32, 1, 45, 11130, 6880],
  ["Christmas Goblin", 25, 1176, 63, 78, 118, 140, 10, 5, 41, 1, 45, 2820, 1710],
  ["Christmas Cookie", 28, 2090, 73, 52, 140, 170, 0, 50, 62, 0, 100, 4610, 2840],
  ["Christmas Orc", 24, 1400, 58, 48, 104, 126, 10, 5, 21, 1, 10, 2610, 1600],
  ["Violent Myst Case", 58, 8450, 106, 108, 460, 660, 5, 10, 3, 1, 75, 0, 0],
  ["Enhanced Anubis", 99, 3800000, 249, 159, 2000, 2300, 30, 30, 94, 2, 120, 660000, 540000],
  ["Antonio", 10, 10, 110, 11, 13, 20, 100, 0, 63, 1, 100, 30, 20],
  ["Merry Christmas", 1, 15, 1000, 2, 0, 0, 100, 99, 1, 0, 1, 0, 0],
];

test("la región Navidad trae los monstruos de Navidad", async ({ page }) => {
  await abrirBuild(page, "#");

  const region = await page.evaluate(() => {
    const form = document.forms.calcForm;
    const opcion = [...form.ENEMY_SORT2.options].find((o) => o.text === "Navidad");
    const { m_Monster: monstruos, j_Monsters } = window.Monster;
    return j_Monsters.regionidx2mobs[opcion.value]
      .filter((id) => id !== "N")
      .map((id) => {
        form.B_Enemy.add(new Option("prueba", id));
        form.B_Enemy.value = String(id);
        window.calc();
        const f = monstruos[id];
        const n = window.n_B;
        return [
          f[1], n[5], n[6], f[5] + f[10], f[5] + f[8],
          n[12], n[13], n[14], n[15], f[3], f[4], f[11], f[16], f[17],
        ];
      });
  });

  expect(region).toEqual(ESPERADOS);

  // Como un cristal del servidor: 1 de daño por golpe.
  const dano = await page.evaluate(() => {
    const form = document.forms.calcForm;
    const id = window.Monster.m_Monster.find((m) => m?.[1] === "Merry Christmas")[0];
    form.B_Enemy.value = String(id);
    form.A_STR.value = "99";
    window.calc();
    return window.InnStr.map((v) => parseInt(v, 10));
  });
  expect(dano).toEqual([1, 1, 1]);
});

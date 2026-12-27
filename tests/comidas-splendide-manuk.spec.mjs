import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

// Sniper con Pinguicula's Fruit Jam contra Luciola Vespa, de beast2.rrf.
const { casos } = JSON.parse(
  readFileSync(
    new URL("./fixtures/beast-bane-str.json", import.meta.url),
    "utf8",
  ),
);
const SNIPER = casos.find(
  ({ replay, monstruo, skill }) =>
    replay === "beast2.rrf" &&
    monstruo === "Luciola Vespa" &&
    skill === "Charge Arrow",
).url;

const SPLENDIDE = [
  "Cornus",
  "Dark Pinguicula",
  "Luciola Vespa",
  "Naga",
  "Pinguicula",
  "Tendrillion",
];
const MANUK = [
  "Bradium Golem",
  "Centipede",
  "Centipede Larva",
  "Hardrock Mammoth",
  "Hillslion",
  "Nepenthes",
  "Tatacho",
];

test("las listas solo tienen los monstruos de cada mapa", async ({ page }) => {
  await abrirBuild(page, SNIPER);
  // Todos los del sim, también los que añade BetterSim.
  const listas = await page.evaluate(() => {
    const previo = window.n_B;
    const en = (esDelMapa) =>
      [...(window.Monster?.m_Monster ?? window.MonsterOBJ)]
        .filter((monstruo) => {
          window.n_B = monstruo;
          return monstruo && esDelMapa();
        })
        .map((monstruo) => monstruo[1])
        .sort();
    const r = {
      manuk: en(window.MANUKU_MONSTER),
      splendide: en(window.SUPURE_MONSTER),
    };
    window.n_B = previo;
    return r;
  });
  expect(listas).toEqual({ manuk: MANUK, splendide: SPLENDIDE });
});

test("el +10 % llega a Cornus y Tatacho, no a Buwaya", async ({ page }) => {
  await abrirBuild(page, SNIPER);
  // Slots de n_A_Buf7: 20, daño en Manuk; 23, daño en Splendide.
  const subida = (nombre) =>
    page.evaluate((monstruo) => {
      const select = document.forms.calcForm.B_Enemy;
      for (const { value, text } of [...select.options]) {
        if (!text.includes(monstruo)) continue;
        select.value = value;
        window.ClickB_Enemy();
        if (window.n_B[1] === monstruo) break;
      }
      const medir = (comida) => {
        window.n_A_Buf7[20] = comida === 20 ? 1 : 0;
        window.n_A_Buf7[23] = comida === 23 ? 1 : 0;
        window.calc();
        return window.Last_DMG_A[2];
      };
      const sin = medir(0);
      const redondeo = (dano) => Math.round((dano / sin) * 100);
      return [window.n_B[1], redondeo(medir(20)), redondeo(medir(23))];
    }, nombre);
  expect(await subida("Cornus")).toEqual(["Cornus", 100, 110]);
  expect(await subida("Tatacho")).toEqual(["Tatacho", 110, 100]);
  for (const ajeno of ["Buwaya", "Buwaya's Slave (dragoncito)"]) {
    expect(await subida(ajeno)).toEqual([ajeno, 100, 100]);
  }
});

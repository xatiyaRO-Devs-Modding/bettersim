import { readFileSync } from "node:fs";
import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

const HUNTER = readFileSync(
  new URL("fixtures/beast-bane-str.json", import.meta.url),
  "utf8",
).match(/https:\/\/www\.xatiyaro\.net\/sim\/#[^"]+/)[0];
const HELL_FLY = 548;
const OSIRIS = 57;
const DOPPELGANGER = 206;
const SATAN_MORROC = 495;
const KING_DRAMOH = 561;
const LEAK = 616;

const elegir = (page, id) =>
  page.evaluate((valor) => {
    const form = document.forms.calcForm;
    form.ENEMY_SORT2.value = "0";
    window.EnemySort();
    form.B_Enemy.value = String(valor);
    window.Bskill();
    window.calc();
  }, id);
const aNumero = (texto) => Number(texto.match(/[\d,.]+/)[0].replaceAll(",", ""));

/** Espera a que el panel sea de ese enemigo y devuelve su fila. */
async function filaDe(page, nombre) {
  const fila = page.locator("#XRO_AtacanteElegido");
  await expect(fila.locator("td").first()).toHaveText(nombre);
  const celdas = await fila.locator("td").allTextContents();
  return {
    segundos: aNumero(celdas[2]),
    golpe: aNumero(celdas[3]),
    dps: aNumero(celdas[4]),
    alFinal: celdas[5],
  };
}

/** Las filas de "Skills counted" que contienen ese ataque. */
const ataques = (page, nombre) =>
  page.evaluate(
    (texto) =>
      [...document.querySelectorAll("#XRO_SkillsEnemigas tr")]
        .map((fila) => [...fila.cells].map((celda) => celda.textContent))
        .filter((celdas) => celdas[1]?.startsWith(texto))
        .map(([vida, , porMinuto, maximo, dps]) => ({
          vida,
          porMinuto: Number(porMinuto),
          maximo: Number(maximo.replaceAll(",", "")),
          dps: Number(dps.replaceAll(",", "")),
        })),
    nombre,
  );

test("lanzan sus skills tan a menudo como en los replays", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, HELL_FLY);
  await filaDe(page, "Hell Fly");
  // Segundos entre usos medidos con `rrf skills --todos` (1371 y 633 usos).
  const [viento] = await ataques(page, "Wind Attack");
  expect(Math.abs(60 / viento.porMinuto - 8.3)).toBeLessThan(0.6);
  const [sangre] = await ataques(page, "Blood Drain");
  expect(Math.abs(60 / sangre.porMinuto - 17)).toBeLessThan(1.5);
});

test("el tiempo entre golpes es el de los replays", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  // AttackDelay es 76 ms; en los replays pega cada 542 (AttackMotion, 540).
  await elegir(page, SATAN_MORROC);
  expect((await filaDe(page, "Satan Morroc")).segundos).toBeCloseTo(0.54, 2);
  // Hell Fly hace lo mismo con cualquier vida.
  await elegir(page, HELL_FLY);
  expect((await filaDe(page, "Hell Fly")).alFinal).toBe("-");
});

test("cada monstruo usa los datos de su versión", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  // Hercules tiene varios con el mismo nombre. Segundos medidos en replays.
  for (const [id, nombre, segundos] of [
    [357, "Egnigem Cenia", 0.592],
    [360, "Kavach Icarus", 0.578],
    [421, "Odium of Thanatos", 0.29],
  ]) {
    await elegir(page, id);
    const fila = await filaDe(page, nombre);
    expect(Math.abs(fila.segundos - segundos)).toBeLessThanOrEqual(0.03);
  }
  // El de 603 383 HP, que tiene Power Up y Grand Cross of Darkness con HP ≤ 30%, y no el
  // de 99 millones.
  await elegir(page, 332);
  expect((await filaDe(page, "Lord of the Dead")).alFinal).toContain(
    "(HP ≤ 30%)",
  );
});

test("una skill quita lo mismo que al elegirla a mano", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, OSIRIS);
  await filaDe(page, "Osiris");
  const [bash] = await ataques(page, "Bash Lv 10");
  const [basico] = await ataques(page, "Basic attack");
  const aMano = await page.evaluate(() => {
    const { B_AtkSkill: skill } = document.forms.calcForm;
    skill.value = "6";
    // Dos veces: el sim usa el Perfect Dodge de la skill del cálculo anterior.
    window.calc();
    window.calc();
    const leer = (id) => parseFloat(document.getElementById(id).textContent);
    return { medio: leer("B_Ave2Atk"), maximo: leer("B_MaxAtk") };
  });
  expect(bash.maximo).toBe(aMano.maximo);
  const porUso = (bash.dps * 60) / bash.porMinuto;
  expect(Math.abs(porUso / aMano.medio - 1)).toBeLessThan(0.02);
  expect(basico.dps).toBeGreaterThan(0);
  // Con una skill elegida a mano solo cuenta esa.
  await expect(page.locator("#XRO_SkillsEnemigas")).toContainText(
    "basic attack only",
  );
});

test("con poca vida pegan más y se puede elegir cuánta tienen", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, DOPPELGANGER);
  const media = await filaDe(page, "Doppelganger");
  const vida = page.locator("#XRO_VidaEnemiga");
  await vida.selectOption("100");
  const llena = await filaDe(page, "Doppelganger");
  await vida.selectOption("10");
  const poca = await filaDe(page, "Doppelganger");
  // Con el % desde el que pega así, que es el de Hercules.
  expect(media.alFinal).toBe(`${poca.dps.toLocaleString("en-US")} (HP ≤ 30%)`);
  await vida.selectOption("0");
  await expect(page.locator("#XRO_AguanteDano td").first()).toContainText(
    "with HP ≤ 30%)",
  );
  expect(poca.dps).toBeGreaterThan(2 * llena.dps);
  // Cada tramo pesa lo que ocupa: 100-80, 80-30 y 30-0.
  await vida.selectOption("50");
  const mitad = await filaDe(page, "Doppelganger");
  const esperada = 0.2 * llena.dps + 0.5 * mitad.dps + 0.3 * poca.dps;
  expect(Math.abs(media.dps - esperada)).toBeLessThanOrEqual(2);
  await expect(page.locator("#XRO_AguanteFuerte td").first()).toContainText(
    "Spiral Pierce",
  );

  // Sin skills, un golpe básico cada tantos segundos.
  await page.locator("#XRO_ConSkills").uncheck();
  const sin = await filaDe(page, "Doppelganger");
  expect(sin.dps).toBeLessThan(media.dps);
  expect(
    Math.abs(sin.dps - sin.golpe / sin.segundos) / sin.dps,
  ).toBeLessThan(0.02);

  const datos = await page.evaluate(() =>
    JSON.parse(JSON.stringify(window.SaveDataToArray())),
  );
  expect(datos.slice(1000)).toEqual([1, 50]);
  await page.evaluate(() => window.ResetState());
  await expect(page.locator("#XRO_ConSkills")).toBeChecked();
  await expect(vida).toHaveValue("0");
  await page.evaluate((guardados) => window.LoadDataFromArray(guardados), datos);
  await expect(page.locator("#XRO_ConSkills")).not.toBeChecked();
  await expect(vida).toHaveValue("50");
});

test("los propios de Xatiya salen de los replays y el resto, de una media", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  const detalle = page.locator("#XRO_SkillsEnemigas");
  await elegir(page, KING_DRAMOH);
  await filaDe(page, "King Dramoh");
  await expect(detalle).toContainText("measured in replays");
  const [bash] = await ataques(page, "Bash");
  // Medido: uno cada 5,9 s.
  expect(Math.abs(60 / bash.porMinuto - 5.9)).toBeLessThan(0.2);
  await elegir(page, LEAK);
  const leak = await filaDe(page, "Leak");
  await expect(detalle).toContainText("average of similar monsters");
  expect(leak.dps).toBeGreaterThan(leak.golpe / leak.segundos);
  // Medir a los parecidos no deja rastro.
  expect(
    await page.evaluate(() => [
      window.n_B[0],
      document.forms.calcForm.B_Enemy.value,
      document.forms.calcForm.B_AtkSkill.options.length,
      document.getElementsByName("BSkillSubNum").length,
    ]),
  ).toEqual([LEAK, String(LEAK), 1, 0]);
});

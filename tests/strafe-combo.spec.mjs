import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

const { casos } = JSON.parse(
  readFileSync(
    new URL("./fixtures/arco-dos-flechas.json", import.meta.url),
    "utf8",
  ),
);
// Sniper contra Cornus (Brute), a los 13,835 s de cornus1.rrf.
const CORNUS = casos.find(
  ({ monstruo, skill }) => monstruo === "Cornus" && skill === "Double Strafe",
).url;
const COMBO = "Double Strafe + Beast Strafing";

const medir = (page, skill) =>
  page.evaluate((nombre) => {
    const select = document.forms.calcForm.A_ActiveSkill;
    select.value = [...select.options].find(({ text }) => text === nombre).value;
    window.ClickActiveSkill();
    window.calc();
    return {
      dano: [...window.w_DMG],
      media: document.getElementById("strID_1").textContent,
      dps: Number(document.getElementById("AveSecondATK").textContent),
      espera: window.wDelay,
    };
  }, skill);

test("suma las dos skills y su ciclo es el de la replay", async ({ page }) => {
  await abrirBuild(page, CORNUS);
  const doble = await medir(page, "Double Strafe");
  const beast = await medir(page, "Beast Strafing");
  const combo = await medir(page, COMBO);

  expect(combo.dano).toEqual(doble.dano.map((dano, i) => dano + beast.dano[i]));
  expect(combo.media).toBe(
    `${combo.dano[1]} (${doble.dano[1]} + ${beast.dano[1]})`,
  );
  // 6795 + 29695 a los 13,835 y 14,591 s; el siguiente, a los 15,344.
  expect(6795 + 29695).toBeGreaterThanOrEqual(combo.dano[0]);
  expect(6795 + 29695).toBeLessThanOrEqual(combo.dano[2]);
  expect(Math.abs(combo.espera - (15.344 - 13.835))).toBeLessThan(0.03);
  expect(combo.dps).toBeCloseTo(combo.dano[1] / combo.espera, 1);
  // Medir el combo no ensucia el cálculo siguiente.
  expect(await medir(page, "Double Strafe")).toEqual(doble);
});

test("contra otras razas cuenta solo Double Strafe", async ({ page }) => {
  await abrirBuild(page, CORNUS);
  await page.evaluate(() => {
    const select = document.forms.calcForm.B_Enemy;
    select.value = [...select.options].find(({ text }) =>
      /^Orc Warrior\b/.test(text),
    ).value;
    window.ClickB_Enemy();
  });
  expect([2, 4]).not.toContain(await page.evaluate(() => window.n_B[2]));
  const doble = await medir(page, "Double Strafe");
  expect(await medir(page, COMBO)).toEqual(doble);
  await expect(page.locator("#bSUB")).toContainText("Only on Brute and Insect");
});

test("Lex Aeterna solo dobla Double Strafe", async ({ page }) => {
  await abrirBuild(page, CORNUS);
  const beast = await medir(page, "Beast Strafing");
  await page.evaluate(() => {
    window.n_B_IJYOU[6] = 1;
  });
  const doble = await medir(page, "Double Strafe");
  const combo = await medir(page, COMBO);
  expect(combo.dano).toEqual(doble.dano.map((dano, i) => dano + beast.dano[i]));
});

test("se guarda en la build y el autoajuste optimiza el combo", async ({
  page,
}) => {
  await abrirBuild(page, CORNUS);
  await medir(page, "Double Strafe");
  await page.locator("#XRO_AutoPanel .subheader").click();
  const ajustar = async () => {
    await page.locator("#XRO_AutoStats").click();
    await page.waitForFunction(() => !document.forms.calcForm.inert);
  };
  await ajustar();
  // El mejor reparto para Double Strafe sola deja la STR a 10.
  const conStatsDeDoble = await medir(page, COMBO);
  await ajustar();
  const combo = await medir(page, COMBO);
  expect(conStatsDeDoble.dps).toBeLessThan(22_000);
  // Una búsqueda aleatoria aparte no encontró nada por encima de 31727,01.
  expect(combo.dps).toBeGreaterThanOrEqual(31_727.01);

  await page.evaluate(() => {
    const datos = window.SaveDataToArray();
    const form = document.forms.calcForm;
    form.A_ActiveSkill.value = "0";
    window.ClickActiveSkill();
    window.LoadDataFromArray(datos);
    window.calc();
  });
  await expect(
    page.locator("[name=A_ActiveSkill] option:checked"),
  ).toHaveText(COMBO);
  expect(
    await page.evaluate(() => Number(document.getElementById("AveSecondATK").textContent)),
  ).toBe(combo.dps);
});

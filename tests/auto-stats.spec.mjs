import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

const leerFixture = (nombre) =>
  JSON.parse(
    fs.readFileSync(new URL(`./fixtures/${nombre}`, import.meta.url), "utf8"),
  );
// Assassin Cross de nivel 98 con Sonic Blow.
const SONIC = leerFixture("builds.json").urlBase;

const leer = () => {
  const form = document.forms.calcForm;
  const stats = ["STR", "AGI", "VIT", "INT", "DEX", "LUK"].map((stat) =>
    Number(form[`A_${stat}`].value),
  );
  return {
    nivel: Number(form.A_BaseLV.value),
    stats,
    puntosLibres: Number(document.getElementById("A_STPOINT").textContent),
    dps: Number(document.getElementById("AveSecondATK").textContent),
  };
};

// El botón y los candados están en una sección que empieza cerrada.
async function abrirSeccion(page) {
  if (await page.locator("#XRO_AutoStats").isHidden()) {
    await page.locator("#XRO_AutoPanel .subheader").click();
  }
}

async function autoajustar(page) {
  await abrirSeccion(page);
  await page.locator("#XRO_AutoStats").click();
  await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
    timeout: 90_000,
  });
  return page.evaluate(leer);
}

test("arriba no hay botón ni candados, solo en su sección", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await abrirSeccion(page);
  await expect(page.getByRole("button", { name: "Auto adjust stats" })).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Lock / })).toHaveCount(6);
  await expect(page.locator("#t_stats button")).toHaveCount(0);
});

test("sube el DPS al máximo sin cambiar el nivel ni pasarse de puntos", async ({
  page,
}) => {
  await abrirBuild(page, SONIC);
  const antes = await page.evaluate(leer);
  expect(antes).toMatchObject({ nivel: 98, dps: 2433 });

  // 2506 es también lo mejor de una búsqueda aleatoria de 6000 repartos.
  const despues = await autoajustar(page);
  expect(despues.nivel).toBe(98);
  expect(despues.puntosLibres).toBeGreaterThanOrEqual(0);
  expect(despues.dps).toBe(2506);

  // Ya es el mejor reparto: repetir no lo toca.
  expect(await autoajustar(page)).toEqual(despues);
});

test("con menos nivel reparte solo los puntos de ese nivel", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await page.evaluate(() => {
    document.forms.calcForm.A_BaseLV.value = "70";
    window.StCalc(1);
    window.calc();
  });
  expect((await page.evaluate(leer)).puntosLibres).toBeLessThan(0);

  const despues = await autoajustar(page);
  expect(despues.nivel).toBe(70);
  expect(despues.puntosLibres).toBeGreaterThanOrEqual(0);
  expect(despues.dps).toBeGreaterThan(0);
});

test("un personaje adoptado no pasa de 80 por stat", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await page.evaluate(() => {
    document.forms.calcForm.A_adopted.checked = true;
    window.calc();
  });
  const despues = await autoajustar(page);
  expect(despues.nivel).toBe(98);
  expect(Math.max(...despues.stats)).toBeLessThanOrEqual(80);
});

test("un stat fijado conserva su valor y no mueve el nivel", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await abrirSeccion(page);
  const candado = page.getByRole("button", { name: "Lock VIT" });
  await expect(candado).toHaveAttribute("aria-pressed", "false");
  await candado.click();
  await expect(candado).toHaveAttribute("aria-pressed", "true");

  // Con "Auto adjust Base Level" marcado, el sim subiría a 99.
  await expect(page.locator('[name="BLVauto"]')).toBeChecked();
  await page.locator('[name="A_VIT"]').selectOption("50");
  const antes = await page.evaluate(leer);
  expect(antes.nivel).toBe(98);
  expect(antes.puntosLibres).toBeLessThan(0);

  const fijado = await autoajustar(page);
  expect(fijado.nivel).toBe(98);
  expect(fijado.stats[2]).toBe(50);
  expect(fijado.puntosLibres).toBeGreaterThanOrEqual(0);
  // Los puntos de VIT salen de los demás: menos que los 2506 sin fijar nada.
  expect(fijado.dps).toBeGreaterThan(2433);
  expect(fijado.dps).toBeLessThan(2506);

  // Al soltarlo vuelve al máximo.
  await candado.click();
  expect((await autoajustar(page)).dps).toBe(2506);
});

test("sin fijar, cambiar un stat ajusta el nivel como siempre", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await page.locator('[name="A_VIT"]').selectOption("50");
  expect((await page.evaluate(leer)).nivel).toBe(99);
});

test("si los fijados no caben en el nivel, avisa y no toca nada", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await abrirSeccion(page);
  for (const stat of ["STR", "AGI", "DEX", "LUK"]) {
    await page.getByRole("button", { name: `Lock ${stat}` }).click();
    await page.locator(`[name="A_${stat}"]`).selectOption("99");
  }
  const antes = await page.evaluate(leer);
  expect(await autoajustar(page)).toEqual(antes);
  await expect(page.locator("#XRO_AutoEstado")).toHaveText(
    /^Locked stats need \d+ more points\.$/,
  );
  await expect(page.locator("#XRO_AutoStats")).toHaveText("Auto adjust stats");
});

// Lord Knight de nivel 96 con Bowling Bash y todos los stats a 1.
const BOWLING =
  "https://www.xatiyaro.net/sim/#WyopMio2RjlGKSoqKioqKilDMTE4QzUuSSE1MTYyRDQxKjRBOTUwKTQ0MSoyODAySjMwNS4yMzc1RDMzN0RBNTI4RDEzQzdBNDA4LCk0QTYyKjQwNzlBNjc4LjMuITFCMSFKNS5CISkxKTEoKCgoKCgoKCgwfjMzJ0VFRS43RjEpMH4xNDQnLCgoKEJIMy4pSEMoKCgoKElJRyxNTUwtRy4pMF0hKSkoSUkhKTAsKjEsLUtMSy4sIUEsMkIhIUMzLEQsNEV+MCdGNixHMEV+MTAnSDEhMiEySUJCSjUsS2UsTGZhbHNNdHJ1LQFNTEtKSUhHRkVEQ0JBLi0qKSghXw==";

test("no se queda en un máximo local (Bowling Bash)", async ({ page }) => {
  await abrirBuild(page, BOWLING);
  const despues = await autoajustar(page);
  // El máximo al recorrer los repartos de STR, AGI y DEX. Antes daba 14793.2.
  expect(despues).toMatchObject({
    nivel: 96,
    stats: [89, 91, 1, 1, 50, 1],
    dps: 14887.5,
  });
});

const elegir = (page, campos) =>
  page.evaluate((lista) => {
    for (const [nombre, valor] of lista) {
      const campo = document.forms.calcForm.elements.namedItem(nombre);
      campo.value = valor;
      campo.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }, campos);

test("ataque básico con katar: aprovecha los saltos de ASPD", async ({ page }) => {
  await abrirBuild(page, SONIC);
  await page.evaluate(() => {
    document.forms.calcForm.A_ActiveSkill.value = "0";
    window.ClickActiveSkill();
    window.calc();
  });
  // Lo mejor de tres búsquedas distintas; mirando AGI y DEX por separado, 2279.89.
  expect((await autoajustar(page)).dps).toBeGreaterThanOrEqual(2281.84);
});

test("con Good Luck, la LUK gana sitio frente a la DEX", async ({ page }) => {
  await abrirBuild(page, BOWLING);
  await page.evaluate(() => {
    document.forms.calcForm.A_ActiveSkill.value = "0";
    window.ClickActiveSkill();
    window.calc();
  });
  // Buwaya Sack Cloth(Bayani), sin encantar y con Good Luck 4.
  await elegir(page, [["A_shoulder", "2591"]]);
  const [, , , , dex, luk] = (await autoajustar(page)).stats;
  await elegir(page, [["XRO_BayaniGarmentEnchant", "55506"]]);
  const conGoodLuck = (await autoajustar(page)).stats;
  expect(conGoodLuck[5]).toBeGreaterThan(luk);
  expect(conGoodLuck[4]).toBeLessThan(dex);
});

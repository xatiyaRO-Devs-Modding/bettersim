import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

const leerFixture = (nombre) =>
  JSON.parse(
    fs.readFileSync(new URL(`./fixtures/${nombre}`, import.meta.url), "utf8"),
  );
// Assassin Cross de nivel 98 con katar y Sonic Blow.
const SONIC = leerFixture("builds.json").urlBase;
// Assassin Cross de nivel 99 con Sonic Blow [Soul Linked], de un replay.
const EXOR = leerFixture("exor-f2.json").casos[0].url;

const ZAPATOS = [
  "Shoes",
  "Aegir's Shoes [1]",
  { Refine: "+9", Card: "Zombie Slaughter Card", Enchant: "Good Luck 5" },
];
const GUANTE = ["Accessory", "Orleans's Glove [1]", { Card: "Mantis Card" }];

const panel = (page) => page.locator("#XRO_AutoPanel");
const lista = (page) => page.locator("#XRO_AutoLista li");
const estado = (page) => page.locator("#XRO_AutoEstado");
const build = (page) =>
  page.evaluate(() => JSON.stringify(window.SaveDataToArray()));
const leer = (page) =>
  page.evaluate(() => {
    const form = document.forms.calcForm;
    const numero = (id) =>
      parseFloat(document.getElementById(id).textContent) || 0;
    return {
      stats: ["STR", "AGI", "VIT", "INT", "DEX", "LUK"].map((stat) =>
        Number(form[`A_${stat}`].value),
      ),
      danoMin: numero("strID_0"),
      danoMedio: numero("strID_1"),
      dps: numero("AveSecondATK"),
      aspd: numero("A_ASPD"),
      flee: numero("A_FLEE"),
    };
  });

async function abrirSeccion(page, url) {
  await abrirBuild(page, url);
  await panel(page).locator(".subheader").click();
}

async function apuntar(page, [tipo, item, resto = {}]) {
  await page.getByLabel("Type:").selectOption({ label: tipo });
  const pieza = page.locator("#XRO_AutoPieza");
  await pieza.getByLabel("Item").selectOption({ label: item });
  for (const [nombre, valor] of Object.entries(resto)) {
    await pieza.getByLabel(nombre).first().selectOption({ label: valor });
  }
  await page.getByRole("button", { name: "Add to list" }).click();
}

async function autoajustar(page, objetivo, minimos = {}) {
  await page.getByLabel("Maximize:").selectOption({ label: objetivo });
  for (const [texto, valor] of Object.entries(minimos)) {
    await panel(page).getByLabel(texto).fill(valor);
  }
  await page.locator("#XRO_AutoStats").click();
  await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
    timeout: 90_000,
  });
  return leer(page);
}

// 109. Sin tipo elegido no se muestra la pieza puesta ni se puede apuntar.
test("el tipo arranca vacío y al volver a él no queda ninguna pieza", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const tipo = page.getByLabel("Type:");
  const selectores = page.locator("#XRO_AutoPieza select");
  const anadir = page.getByRole("button", { name: "Add to list" });
  const vacio = async () => {
    await expect(tipo.locator("option:checked")).toHaveText("(No Equipment)");
    await expect(selectores).toHaveCount(0);
    await expect(anadir).toBeDisabled();
  };
  await vacio();
  await tipo.selectOption({ label: "Shoes" });
  await expect(selectores.first()).toBeVisible();
  await expect(anadir).toBeEnabled();
  await tipo.selectOption({ label: "(No Equipment)" });
  await vacio();
});

test("la lista apunta cartas y encantamientos sin tocar la build y se conserva", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const antes = await build(page);
  await apuntar(page, ZAPATOS);
  await apuntar(page, GUANTE);
  // Con katar no se puede llevar escudo, pero sí apuntarlo.
  await apuntar(page, ["Shield", "Valkyrja's Shield [1]"]);
  expect(await build(page)).toBe(antes);
  await expect(lista(page)).toHaveText([
    /Shoes: \+9 Aegir's Shoes \[1\] · Zombie Slaughter Card · Good Luck 5$/,
    /Accessory: Orleans's Glove \[1\] · Mantis Card$/,
    /Shield: Valkyrja's Shield \[1\]/,
  ]);
  await expect(panel(page).locator(".subheader")).toContainText("[Active]");

  await abrirSeccion(page, SONIC);
  await expect(lista(page)).toHaveCount(3);
  await page
    .getByRole("button", { name: "Remove Valkyrja's Shield [1]" })
    .click();
  await expect(lista(page)).toHaveCount(2);
});

test("busca equipo y stats a la vez, y Undo lo devuelve todo", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const antes = await build(page);
  await apuntar(page, ZAPATOS);
  await apuntar(page, GUANTE);
  await apuntar(page, GUANTE);
  const fin = await autoajustar(page, "Damage Per Second", { Flee: "240" });
  // El mejor de las 8 combinaciones puestas a mano, cada una con sus stats: con
  // un guante. Con los dos baja a 2295, y sin cambiar nada se queda en 2474.
  expect(fin.dps).toBe(2670);
  expect(fin.flee).toBeGreaterThanOrEqual(240);
  await expect(estado(page)).toContainText("Equipped Shoes: +9 Aegir's Shoes");
  await expect(estado(page)).toContainText("All minimums reached.");
  // Los dos zapatos y accesorios de antes quedan apuntados para poder volver.
  expect(await lista(page).count()).toBeGreaterThan(3);
  await expect(lista(page).first()).toContainText("(equipped)");

  await page.getByRole("button", { name: "Undo" }).click();
  expect(await build(page)).toBe(antes);
});

test("no cambia lo puesto por algo peor ni por lo que no se puede llevar", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const solo = await autoajustar(page, "Damage Per Second");
  await page.getByRole("button", { name: "Undo" }).click();
  await apuntar(page, ["Shield", "Valkyrja's Shield [1]"]);
  await apuntar(page, ["Weapon", "Main Gauche [3]"]);
  await apuntar(page, ["Shoes", "Sandals"]);
  const fin = await autoajustar(page, "Damage Per Second");
  expect(fin).toEqual(solo);
  await expect(estado(page)).toContainText(
    "Your current equipment is the best option.",
  );
  await expect(lista(page)).toHaveCount(3);
});

test("con mínimos, el equipo libera puntos para INT y el daño aguanta al recargar", async ({
  page,
}) => {
  await abrirSeccion(page, EXOR);
  // Con Berserk Potion: el EDP de esta build no da ASPD.
  await page.evaluate(() => {
    window.n_A_Buf7[35] = 3;
    window.calc();
  });
  await apuntar(page, [
    "Garment",
    "Aegir's Mantle [1]",
    { Refine: "+9", Enchant: "Fighting Spirit 4" },
  ]);
  const fin = await autoajustar(page, "INT", {
    "Minimum Damage": "200k",
    ASPD: "178",
  });
  // Con lo puesto solo llega a INT 71.
  expect(fin.stats[3]).toBe(73);
  expect(fin.danoMin).toBeGreaterThanOrEqual(200_000);
  expect(fin.aspd).toBeGreaterThanOrEqual(178);
  // 98. La LUK que quita el manto no vuelve como si fuera comida.
  await page.evaluate(() => {
    window.LoadDataFromArray(window.SaveDataToArray());
    window.calc();
  });
  expect(await leer(page)).toEqual(fin);
});

test("avisa de las piezas que esa clase no puede usar", async ({ page }) => {
  await abrirSeccion(page, SONIC);
  await apuntar(page, ["Shoes", "Sandals"]);
  await page.evaluate(() => {
    const [pieza] = JSON.parse(localStorage.getItem("XRO_AutoPiezas"));
    pieza.valores[0] = "99999";
    localStorage.setItem("XRO_AutoPiezas", JSON.stringify([pieza]));
  });
  await abrirSeccion(page, SONIC);
  await autoajustar(page, "Damage Per Second");
  await expect(estado(page)).toContainText("1 listed item(s) skipped");
});

import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import {
  abrirBuild,
  esperarBetterSimListo,
  leerCodigoBetterSim,
} from "./helpers/sim.mjs";

const leerFixture = (nombre) =>
  JSON.parse(
    fs.readFileSync(new URL(`./fixtures/${nombre}`, import.meta.url), "utf8"),
  );
// Assassin Cross de nivel 98 con Sonic Blow.
const SONIC = leerFixture("builds.json").urlBase;
// Assassin Cross de nivel 99 con Sonic Blow [Soul Linked] contra Exor F2 Mago.
const EXOR = leerFixture("exor-f2.json").casos[0].url;

const leer = () => {
  const form = document.forms.calcForm;
  const numero = (id) =>
    parseFloat(document.getElementById(id).textContent) || 0;
  return {
    nivel: Number(form.A_BaseLV.value),
    stats: Object.fromEntries(
      ["STR", "AGI", "VIT", "INT", "DEX", "LUK"].map((stat) => [
        stat,
        Number(form[`A_${stat}`].value),
      ]),
    ),
    puntosLibres: numero("A_STPOINT"),
    danoMin: numero("strID_0"),
    dps: numero("AveSecondATK"),
    aspd: numero("A_ASPD"),
    hit: numero("A_HIT"),
    flee: numero("A_FLEE"),
    hp: numero("A_MaxHP"),
    sp: numero("A_MaxSP"),
  };
};

const cabecera = (page) => page.locator("#XRO_AutoPanel .subheader");
const estado = (page) => page.locator("#XRO_AutoEstado");

async function abrirSeccion(page, url) {
  await abrirBuild(page, url);
  await cabecera(page).click();
}

async function autoajustar(page, objetivo, minimos = {}) {
  await page.getByLabel("Maximize:").selectOption({ label: objetivo });
  for (const [texto, valor] of Object.entries(minimos)) {
    await page.locator("#XRO_AutoPanel").getByLabel(texto).fill(valor);
  }
  await page.locator("#XRO_AutoStats").click();
  await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
    timeout: 90_000,
  });
  return page.evaluate(leer);
}

test("va debajo de Manual Edits on Enemy, cerrada y sin nada activo", async ({
  page,
}) => {
  await abrirBuild(page, SONIC);
  const enemigo = await page.locator("#B_MANUAL").boundingBox();
  const seccion = await page.locator("#XRO_AutoPanel").boundingBox();
  expect(seccion.y).toBeGreaterThanOrEqual(enemigo.y + enemigo.height);
  expect(seccion.x).toBe(enemigo.x);
  await expect(page.getByLabel("Maximize:")).toBeHidden();
  await expect(cabecera(page)).not.toContainText("[Active]");

  await cabecera(page).click();
  await expect(page.getByLabel("Maximize:")).toBeVisible();
  // Sin mínimos, el mayor DPS.
  expect((await autoajustar(page, "Damage Per Second")).dps).toBe(2506);
  await expect(estado(page)).toBeEmpty();
});

test("daño y ASPD mínimos, y lo que sobra a INT", async ({ page }) => {
  await abrirSeccion(page, EXOR);
  // Con Berserk Potion: el EDP de esta build no da ASPD.
  await page.evaluate(() => {
    window.n_A_Buf7[35] = 3;
    window.calc();
  });
  const despues = await autoajustar(page, "INT", {
    "Minimum Damage": "200k",
    ASPD: "178",
  });
  expect(despues.nivel).toBe(99);
  expect(despues.puntosLibres).toBeGreaterThanOrEqual(0);
  expect(despues.danoMin).toBeGreaterThanOrEqual(200_000);
  expect(despues.aspd).toBeGreaterThanOrEqual(178);
  // Lo mismo que una búsqueda aleatoria aparte.
  expect(despues.stats.INT).toBeGreaterThanOrEqual(71);
  await expect(estado(page)).toContainText("All minimums reached.");
  await expect(cabecera(page)).toContainText("[Active]");
});

test("si un mínimo no se alcanza, lo dice y deja lo más cercano", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const despues = await autoajustar(page, "Damage Per Second", { HIT: "900" });
  expect(despues.nivel).toBe(98);
  expect(despues.stats.DEX).toBe(99);
  await expect(estado(page)).toContainText(
    `Not reachable with these points: HIT ${despues.hit} of 900.`,
  );
  await expect(page.locator("#XRO_AutoStats")).toHaveText("Auto adjust stats");
});

test("varios mínimos a la vez, con el mayor DPS posible", async ({ page }) => {
  await abrirSeccion(page, SONIC);
  const libre = await autoajustar(page, "Damage Per Second");
  const despues = await autoajustar(page, "Damage Per Second", {
    Flee: "250",
    "Max HP": "12.000",
    "Max SP": "900",
  });
  expect(despues.flee).toBeGreaterThanOrEqual(250);
  expect(despues.hp).toBeGreaterThanOrEqual(12_000);
  expect(despues.sp).toBeGreaterThanOrEqual(900);
  expect(despues.puntosLibres).toBeGreaterThanOrEqual(0);
  expect(despues.dps).toBeLessThan(libre.dps);
  await expect(estado(page)).toContainText("All minimums reached.");
});

test("con el objetivo al máximo, lo que sobra va al DPS", async ({ page }) => {
  await abrirSeccion(page, SONIC);
  const despues = await autoajustar(page, "VIT");
  expect(despues.stats.VIT).toBe(99);
  expect(despues.puntosLibres).toBeLessThan(12);
  expect(despues.stats.STR).toBeGreaterThan(50);
});

test("los stats de la sección son los de arriba y se pueden fijar", async ({
  page,
}) => {
  await abrirSeccion(page, SONIC);
  const seccion = page.locator("#XRO_AutoPanel");
  const candado = seccion.getByRole("button", { name: "Lock VIT" });
  await candado.click();
  await expect(candado).toHaveAttribute("aria-pressed", "true");
  // Con la sección cerrada, se sigue viendo que hay algo fijado.
  await expect(cabecera(page)).toContainText("[Active]");
  await seccion.getByLabel("VIT", { exact: true }).selectOption("40");
  await expect(page.locator('[name="A_VIT"]')).toHaveValue("40");
  expect((await page.evaluate(leer)).nivel).toBe(98);

  const despues = await autoajustar(page, "Damage Per Second");
  expect(despues.stats.VIT).toBe(40);
  await expect(seccion.getByLabel("STR", { exact: true })).toHaveValue(
    String(despues.stats.STR),
  );

  await candado.click();
  await expect(candado).toHaveAttribute("aria-pressed", "false");
  await expect(cabecera(page)).not.toContainText("[Active]");
});

test("un número mal escrito se marca y no cuenta", async ({ page }) => {
  await abrirSeccion(page, SONIC);
  const campo = page.locator("#XRO_AutoPanel").getByLabel("Flee");
  await campo.fill("mucho");
  await expect(campo).toHaveAttribute("aria-invalid", "true");
  await expect(cabecera(page)).not.toContainText("[Active]");
  await campo.fill("250");
  await expect(campo).toHaveAttribute("aria-invalid", "false");
  await expect(cabecera(page)).toContainText("[Active]");
});

test("al entrar de cero, con el script desde el principio", async ({ page }) => {
  // Como Tampermonkey: BetterSim monta la sección antes que el sim las suyas.
  await page.addInitScript({ content: leerCodigoBetterSim() });
  await page.goto("https://www.xatiyaro.net/sim/", { waitUntil: "load" });
  await esperarBetterSimListo(page);
  await expect(page.locator("#XRO_CaviChangelog > summary")).toBeVisible();
  const colores = () =>
    page.evaluate(() =>
      ["A10TD", "XRO_AutoPanel .subheader"].map(
        (donde) => document.querySelector(`#${donde}`).style.backgroundColor,
      ),
    );
  for (const tema of ["3", "0"]) {
    await page.locator("#theme").selectOption(tema);
    const [enemigo, seccion] = await colores();
    expect(seccion).toBe(enemigo);
  }
});

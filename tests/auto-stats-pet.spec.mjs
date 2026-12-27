import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

// Hunter contra Cornus, de beast2.rrf.
const URL = JSON.parse(
  readFileSync(
    new globalThis.URL("./fixtures/deviruchi-stone.json", import.meta.url),
    "utf8",
  ),
).casos[0].url;
const DEVIRUCHI = 1109;
const CHONCHON = 1011;
const PROMEDIADO = 900000;

const pet = (page) => page.evaluate(() => Number(window.n_A_Buf8[0]));
const efectos = (page) =>
  page.evaluate(() => window.n_A_Buf8.slice(8, 12).map(Number));
const dano = (page) =>
  page.evaluate(() =>
    parseFloat(document.getElementById("strID_1").textContent),
  );

// Pone esa pet (y su bono promediado) a mano y cierra Additional Effects.
async function poner(page, id, promediado = false) {
  await page.evaluate(() => window.Buf8SW(1));
  await page.locator("[name=A8_Pet]").selectOption(String(id));
  if (promediado) {
    await page
      .locator("[name=A8_Skill8]")
      .selectOption(String((PROMEDIADO + id) << 4));
  }
  await page.evaluate(() => window.Buf8SW(0));
  await page.evaluate(() => window.calc());
}

async function probarDeviruchi(page) {
  await page.locator("#XRO_AutoPanel .subheader").click();
  await page.getByLabel("Type:").selectOption({ label: "Pet" });
  await page
    .locator("#XRO_AutoPieza")
    .getByLabel("Item")
    .selectOption({ label: "Deviruchi" });
  await page.getByRole("button", { name: "Add to list" }).click();
  await expect(page.locator("#XRO_AutoLista li")).toHaveText([/Pet: Deviruchi/]);
  await page.locator("#XRO_AutoStats").click();
  await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
    timeout: 90_000,
  });
}

test("pone la pet de la lista, con Additional Effects cerrado, y Undo la quita", async ({
  page,
}) => {
  await abrirBuild(page, URL);
  await poner(page, 0);
  const antes = await dano(page);
  await probarDeviruchi(page);
  expect(await pet(page)).toBe(DEVIRUCHI);
  expect(await dano(page)).toBeGreaterThan(antes);
  await expect(page.locator("#XRO_AutoEstado")).toContainText(
    "Equipped Pet: Deviruchi.",
  );
  await page.getByRole("button", { name: "Undo" }).click();
  expect(await pet(page)).toBe(0);
  expect(await dano(page)).toBe(antes);
});

test("con el bono de mascota elegido, la nueva pet entra con el suyo", async ({
  page,
}) => {
  await abrirBuild(page, URL);
  await poner(page, CHONCHON, true);
  await probarDeviruchi(page);
  expect(await pet(page)).toBe(DEVIRUCHI);
  expect(await efectos(page)).toContain((PROMEDIADO + DEVIRUCHI) << 4);
  await page.getByRole("button", { name: "Undo" }).click();
  expect(await pet(page)).toBe(CHONCHON);
  expect(await efectos(page)).toContain((PROMEDIADO + CHONCHON) << 4);
});

test("con Additional Effects abierto, el desplegable queda en la pet nueva", async ({
  page,
}) => {
  await abrirBuild(page, URL);
  await poner(page, CHONCHON, true);
  await page.evaluate(() => window.Buf8SW(1));
  await probarDeviruchi(page);
  await expect(page.locator("[name=A8_Pet]")).toHaveValue(String(DEVIRUCHI));
  await expect(page.locator("[name=A8_Skill8]")).toHaveValue(
    String((PROMEDIADO + DEVIRUCHI) << 4),
  );
});

import { readFileSync } from "node:fs";
import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

const HUNTER = readFileSync(
  new URL("fixtures/beast-bane-str.json", import.meta.url),
  "utf8",
).match(/https:\/\/www\.xatiyaro\.net\/sim\/#[^"]+/)[0];
const OSIRIS = 57;
const ISIS = 20;
const MUMMY = 42;
const PRIMERA = 1100;

const elegir = (page, id) =>
  page.evaluate((valor) => {
    const form = document.forms.calcForm;
    form.ENEMY_SORT2.value = "0";
    window.EnemySort();
    form.B_Enemy.value = String(valor);
    window.Bskill();
    window.calc();
  }, id);

/** Lo que el sim dice que pega ese monstruo con `total` de ellos encima. */
async function golpeDelSim(page, id, total) {
  await elegir(page, id);
  return page.evaluate((n) => {
    const { B_num: cuantos } = document.forms.calcForm;
    const antes = cuantos.selectedIndex;
    cuantos.selectedIndex = n - 1;
    window.calc();
    const golpe = parseFloat(document.getElementById("B_Ave2Atk").textContent);
    cuantos.selectedIndex = antes;
    window.calc();
    return golpe;
  }, total);
}

const boton = (page, texto) =>
  page.locator("#XRO_Esclavos button", { hasText: texto });
const fila = (page, i) =>
  page
    .locator("#XRO_Atacantes table tr")
    .filter({ has: page.locator("[data-campo=atacante]") })
    .nth(i);
const celda = async (donde, i) =>
  Number(
    (await donde.locator("td").nth(i).textContent()).replaceAll(",", ""),
  );
const guardado = (page) =>
  page.evaluate(() => JSON.parse(JSON.stringify(window.SaveDataToArray())));

test("los esclavos del MVP pegan como si fueran el enemigo elegido", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  const isis = await golpeDelSim(page, ISIS, 8);
  const osiris = await golpeDelSim(page, OSIRIS, 8);
  expect(isis).toBeGreaterThan(1);
  expect(osiris).not.toBeCloseTo(isis, 0);
  await expect(page.locator("#XRO_Esclavos button")).toHaveText([
    "Add 5 Ancient Mummy",
    "Add 7 Isis",
  ]);
  await boton(page, "7 Isis").click();
  await expect(fila(page, 0).locator("[data-campo=cuantos]")).toHaveValue("7");
  await expect
    .poll(async () => Math.abs((await celda(fila(page, 0), 3)) - isis))
    .toBeLessThan(1);
  // El elegido también nota que son ocho: menos DEF y menos FLEE.
  const elegido = page.locator("#XRO_AtacanteElegido");
  expect(Math.abs((await celda(elegido, 3)) - osiris)).toBeLessThan(1);
  await expect(page.locator("#XRO_AguanteDano td").first()).toContainText(
    "from 8 enemies",
  );
  const suma = (await celda(fila(page, 0), 4)) + (await celda(elegido, 4));
  const total = Number(
    (await page.locator("#XRO_AguanteDano td").first().textContent())
      .match(/^[\d,]+/)[0]
      .replaceAll(",", ""),
  );
  expect(Math.abs(total - suma)).toBeLessThanOrEqual(1);
  // Medirlos deja puesto al elegido.
  expect(
    await page.evaluate(() => [
      document.forms.calcForm.B_Enemy.value,
      window.n_B[0],
      document.forms.calcForm.B_num.selectedIndex,
    ]),
  ).toEqual([String(OSIRIS), OSIRIS, 0]);
});

test("los debuffs y Manual Edits son solo del enemigo elegido", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, OSIRIS);
  await boton(page, "7 Isis").click();
  const golpe = () => celda(fila(page, 0), 3);
  await expect.poll(golpe).toBeGreaterThan(1);
  const antes = await golpe();
  const suyo = page.locator("#XRO_AtacanteElegido");
  const elegidoAntes = await celda(suyo, 3);
  await page.evaluate(() => {
    window.EnemyKyoukaSW(1);
    window.Buf10SW(1);
    window.n_B_manual[40] = 500;
    document.forms.calcForm.BRG_RC25.value = "500";
    window.calc();
  });
  const manual = await page.evaluate(() => [...window.n_B_manual]);
  await expect.poll(() => celda(suyo, 3)).toBeGreaterThan(elegidoAntes);
  expect(await golpe()).toBe(antes);
  expect(await page.evaluate(() => [...window.n_B_manual])).toEqual(manual);
});

test("cambiar de enemigo se lleva a sus esclavos y deja a los demás", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, 1);
  await expect(page.locator("#XRO_AtacanteElegido")).toContainText(
    "Archer Skeleton",
  );
  await expect(page.locator("#XRO_Esclavos button")).toHaveCount(0);
  await page.locator("#XRO_AtacanteAnadir").click();
  await fila(page, 0).locator("select").selectOption(String(MUMMY));
  await fila(page, 0).locator("[data-campo=cuantos]").fill("3");
  await fila(page, 0).locator("[data-campo=cuantos]").blur();
  await elegir(page, OSIRIS);
  await boton(page, "7 Isis").click();
  await expect(page.locator("[data-campo=atacante]")).toHaveCount(2);
  await elegir(page, 1);
  await expect(page.locator("[data-campo=atacante]")).toHaveCount(1);
  await expect(fila(page, 0).locator("select")).toHaveValue(String(MUMMY));
  await page.locator("#XRO_AtacantesVaciar").click();
  await expect(page.locator("[data-campo=atacante]")).toHaveCount(0);
});

test("se guardan a partir de la posición 1100 y vuelven con la URL", async ({
  page,
}) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, OSIRIS);
  expect((await guardado(page)).length).toBe(1000);
  await boton(page, "7 Isis").click();
  await boton(page, "5 Ancient Mummy").click();
  const segundos = fila(page, 1).locator("[data-campo=segundos]");
  await segundos.fill("1.5");
  await segundos.blur();
  const datos = await guardado(page);
  expect(datos.slice(1000, PRIMERA).every((valor) => valor === 0)).toBe(true);
  expect(datos.slice(PRIMERA)).toEqual([ISIS, 7, 0, 1, MUMMY, 5, 1500, 1]);

  const url = await page.evaluate(
    (guardados) =>
      `https://www.xatiyaro.net/sim/#${window.btoa(
        window.JSONCrush.crush(JSON.stringify(guardados)),
      )}`,
    datos,
  );
  const otra = await page.context().newPage();
  await abrirBuild(otra, url);
  await expect(otra.locator("[data-campo=atacante]")).toHaveCount(2);
  await expect(otra.locator("#XRO_AtacanteElegido")).toContainText("Osiris");
  await expect(fila(otra, 1).locator("[data-campo=segundos]")).toHaveValue(
    "1.5",
  );
  expect((await guardado(otra)).slice(PRIMERA)).toEqual(datos.slice(PRIMERA));
  await otra.evaluate(() => window.ResetState());
  await expect(otra.locator("[data-campo=atacante]")).toHaveCount(0);
});

test("cuántos iguales se aguantan con los demás encima", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, 1);
  // Con golpes básicos, que son los que se cuentan abajo a mano.
  await page.locator("#XRO_ConSkills").uncheck();
  await page.locator("#XRO_Poteo td.subheader").first().click();
  await page.locator("#XRO_Poteo .xro-anadir").click();
  await page
    .locator("#XRO_Poteo [data-campo=consumible]")
    .selectOption("547");
  await page.locator("#XRO_IntervaloEnemigo").fill("0.2");
  await page.locator("#XRO_IntervaloEnemigo").blur();
  const aguanta = page.locator("#XRO_AguanteCuantos td").first();
  await expect(aguanta).toHaveText(/^\d+/);
  const solo = parseInt(await aguanta.textContent(), 10);
  await page.locator("#XRO_AtacanteAnadir").click();
  await fila(page, 0).locator("select").selectOption(String(MUMMY));
  await fila(page, 0).locator("[data-campo=cuantos]").fill("4");
  await fila(page, 0).locator("[data-campo=cuantos]").blur();
  await expect(aguanta).toContainText("besides the other 4");
  const con = parseInt(await aguanta.textContent(), 10);
  expect(con).toBeLessThan(solo);
  // A mano, con el sim: `n` esqueletos y 4 momias, contando `n + 4` atacantes.
  const cura = Number(
    (await page.locator("#XRO_Poteo .xro-total").textContent())
      .match(/([\d,]+) HP\/s/)[1]
      .replaceAll(",", ""),
  );
  const retardo = Number(
    await fila(page, 0).locator("[data-campo=segundos]").getAttribute("placeholder"),
  );
  await page.locator("#XRO_AtacantesVaciar").click();
  const recibido = async (n) =>
    (n ? (n * (await golpeDelSim(page, 1, n + 4))) / 0.2 : 0) +
    (4 * (await golpeDelSim(page, MUMMY, n + 4))) / retardo;
  expect(await recibido(con)).toBeLessThanOrEqual(cura + 5);
  expect(await recibido(con + 1)).toBeGreaterThan(cura - 5);
});

test("los esclavos salen de Hercules", async ({ page }) => {
  await abrirBuild(page, HUNTER);
  await elegir(page, 422);
  await expect(page.locator("#XRO_Esclavos button")).toHaveText([
    "Add 2 Maero of Thanatos + 2 Despero of Thanatos + 1 Odium of Thanatos + 1 Dolor of Thanatos",
  ]);
  await elegir(page, 228);
  await expect(page.locator("#XRO_Esclavos button")).toHaveText([
    "Add 6 Baphomet Jr.",
  ]);
});

import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

const leerFixture = (nombre) =>
  JSON.parse(
    readFileSync(new URL(`./fixtures/${nombre}`, import.meta.url), "utf8"),
  );
// Hunter con Deviruchi contra Cornus, de beast2.rrf.
const DEVIRUCHI = leerFixture("deviruchi-stone.json").casos[0].url;
const PROMEDIADO = 900000;

// petskillbonus(tipo, valor, dura, pausa) de Hercules pre-re. El ciclo del
// Deviruchi es también el de las replays: puesto a los 54,982 s de beast2.rrf,
// quitado a los 74,992 y puesto otra vez a los 114,986.
const CICLOS = [
  ["ChonChon", 1011, 10, 50],
  ["Steel ChonChon", 1042, 20, 40],
  ["Picky", 1049, 10, 50],
  ["Rocker", 1052, 10, 50],
  ["Lunatic", 1063, 10, 50],
  ["Deviruchi", 1109, 20, 40],
  ["Savage Babe", 1167, 10, 50],
];

const abrirEfectos = (page) => page.evaluate(() => window.Buf8SW(1));
const elegir = (page, nombre, valor) =>
  page.locator(`[name=${nombre}]`).selectOption(String(valor));
const usar = (page, skill) =>
  page.evaluate((valor) => {
    document.forms.calcForm.A_ActiveSkill.value = valor;
    window.ClickActiveSkill();
    window.calc();
  }, String(skill));
const leer = (page) =>
  page.evaluate(() => {
    window.calc();
    const texto = (id) => document.getElementById(id).textContent;
    return {
      dano: [0, 1, 2].map((i) => parseFloat(texto(`strID_${i}`))),
      dps: Number(texto("AveSecondATK")),
      refresh: Number(document.getElementById("XRO_DpsRefresh").textContent),
      espera: window.wDelay,
      str: window.n_A_STR,
      aspd: texto("A_ASPD"),
    };
  });
const efectos = (page) =>
  page.evaluate(() => window.n_A_Buf8.slice(8, 12).map(Number));

test("el DPS es la media en el tiempo, con el ciclo de cada mascota", async ({
  page,
}) => {
  await abrirBuild(page, DEVIRUCHI);
  await usar(page, 40);
  await abrirEfectos(page);
  for (const [nombre, id, dura, pausa] of CICLOS) {
    await elegir(page, "A8_Pet", id);
    await expect(
      page.locator(`[name=A8_Skill8] option[value="${(PROMEDIADO + id) << 4}"]`),
    ).toHaveText(
      new RegExp(`^${nombre} \\[.*averaged: ${dura} s of every ${dura + pausa} s\\]$`),
    );
    const sin = await leer(page);
    await elegir(page, "A8_Skill8", id << 4);
    const con = await leer(page);
    await elegir(page, "A8_Skill8", (PROMEDIADO + id) << 4);
    const media = await leer(page);

    const parte = dura / (dura + pausa);
    expect(
      Math.abs(media.dps - (parte * con.dps + (1 - parte) * sin.dps)),
      nombre,
    ).toBeLessThan(0.02);
    expect([media.dano[0], media.dano[2]]).toEqual([sin.dano[0], con.dano[2]]);
    expect(media.dano[1]).toBeGreaterThanOrEqual(sin.dano[1]);
    expect(media.dano[1]).toBeLessThanOrEqual(con.dano[1]);
    expect([media.str, media.aspd]).toEqual([sin.str, sin.aspd]);
  }
});

test("Deviruchi: valores contrastados, y con las dos opciones cuenta el bono entero", async ({
  page,
}) => {
  await abrirBuild(page, DEVIRUCHI);
  await usar(page, 40);
  await abrirEfectos(page);
  await elegir(page, "A8_Skill8", (PROMEDIADO + 1109) << 4);
  // Al elegirlo cuenta ya, sin otro cálculo: 9916,07 un tercio del tiempo y
  // 9380,63 el resto.
  await expect(page.locator("#AveSecondATK")).toHaveText("9559.11");
  await expect(page.locator("#strID_1")).toHaveText("6909 (6876 / 6971)");
  await expect(page.locator("#XRO_PetAverageRow")).toHaveText(
    /Pet Bonus \(20 of every 60 s\)\s*9380\.63 \/ 9916\.07 DPS/,
  );

  await elegir(page, "A8_Skill9", 1109 << 4);
  await expect(page.locator("#AveSecondATK")).toHaveText("9916.07");
  await expect(page.locator("#XRO_PetAverageRow")).toBeHidden();
});

test("se guarda en la build y aguanta un cambio de equipo con efectos propios", async ({
  page,
}) => {
  const PROMEDIO = (PROMEDIADO + 1109) << 4;
  await abrirBuild(page, DEVIRUCHI);
  await abrirEfectos(page);
  await elegir(page, "A8_Skill8", PROMEDIO);
  const antes = await leer(page);
  // Vanberk Card trae un efecto temporal: el sim los quitaba todos.
  const ponerCarta = (valor) =>
    page.evaluate((carta) => {
      const form = document.forms.calcForm;
      form.A_head1_card.value = form.A_head2_card.value = carta;
      window.calc();
    }, valor);
  await ponerCarta("0");
  expect(await efectos(page)).toEqual([PROMEDIO, 0, 0, 0]);
  await ponerCarta("4411");
  expect(await leer(page)).toEqual(antes);

  await page.evaluate(() => {
    const datos = window.SaveDataToArray();
    window.n_A_Buf8[8] = 0;
    window.LoadDataFromArray(datos);
  });
  expect(await leer(page)).toEqual(antes);

  // Con otra mascota, el bono de la anterior se va.
  await elegir(page, "A8_Pet", 1049);
  expect(await efectos(page)).toEqual([0, 0, 0, 0]);
});

test("Auto adjust stats optimiza el promedio, y Undo conserva el efecto", async ({
  page,
}) => {
  const PROMEDIO = (PROMEDIADO + 1109) << 4;
  await abrirBuild(page, DEVIRUCHI);
  await usar(page, 976);
  await abrirEfectos(page);
  await elegir(page, "A8_Skill8", PROMEDIO);
  const antes = await page.evaluate(() =>
    JSON.stringify(window.SaveDataToArray()),
  );
  await page.locator("#XRO_AutoPanel .subheader").click();
  // Una pieza peor, sin la carta que trae un efecto temporal.
  await page.getByLabel("Type:").selectOption("Middle headgear");
  await page
    .locator("#XRO_AutoPieza")
    .getByLabel("Card")
    .selectOption("0");
  await page.getByRole("button", { name: "Add to list" }).click();
  await page.locator("#XRO_AutoStats").click();
  await page.waitForFunction(() => !document.forms.calcForm.inert, null, {
    timeout: 60_000,
  });
  // Una búsqueda aleatoria aparte no encontró nada por encima.
  expect((await leer(page)).dps).toBeGreaterThanOrEqual(34_282.17);
  expect(await efectos(page)).toEqual([PROMEDIO, 0, 0, 0]);

  await page.getByRole("button", { name: "Undo" }).click();
  expect(
    await page.evaluate(() => JSON.stringify(window.SaveDataToArray())),
  ).toBe(antes);
});

test("con Forced Motion, el DPS con refresh también es la media en el tiempo", async ({
  page,
}) => {
  await abrirBuild(page, leerFixture("builds.json").urlBase);
  await abrirEfectos(page);
  await elegir(page, "A8_Pet", 1109);
  const sin = await leer(page);
  await elegir(page, "A8_Skill8", 1109 << 4);
  const con = await leer(page);
  await elegir(page, "A8_Skill8", (PROMEDIADO + 1109) << 4);
  const media = await leer(page);
  expect(con.refresh).toBeGreaterThan(sin.refresh);
  expect(Math.abs(media.refresh - (con.refresh + 2 * sin.refresh) / 3)).toBeLessThan(0.02);
  expect(Math.abs(media.dps - (con.dps + 2 * sin.dps) / 3)).toBeLessThan(0.02);
});

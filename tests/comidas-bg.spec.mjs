import { test, expect } from "./helpers/test.mjs";
import { esperarSimVanilla, inyectarBetterSimEnPagina } from "./helpers/sim.mjs";

async function abrirSim(page) {
  await page.goto("https://www.xatiyaro.net/sim/", {
    waitUntil: "load",
    timeout: 90_000,
  });
  await esperarSimVanilla(page);
  await inyectarBetterSimEnPagina(page);
  await page.evaluate(() => {
    window.Buf7SW(1);
    window.calc();
  });
}

async function marcar(page, nombres, activos) {
  return page.evaluate(
    ({ nombres, activos }) => {
      const form = document.forms.calcForm;
      for (const nombre of nombres) {
        const campo = form.elements.namedItem(nombre);
        if (!campo) {
          throw new Error(`No existe ${nombre}`);
        }
        campo.checked = activos.includes(nombre);
      }
      window.calc();
      const matk = document.getElementById("A_MATK")?.textContent ?? "";
      const primero = (texto) => {
        const match = String(texto).match(/-?\d+/);
        return match ? Number(match[0]) : null;
      };
      return {
        atk: Number(window.n_A_ATK),
        matk: primero(matk),
        cri: Number(window.n_A_CRI),
        pd: Number(window.n_A_LUCKY),
        hp: Number(window.n_A_MaxHP),
        cake: document.getElementById("EN727")?.textContent ?? "",
        abrasivo: !!document.getElementById("XRO_MilitaryAbrasive"),
        coating: !!document.getElementById("XRO_MilitaryCoating"),
        racion: !!document.getElementById("XRO_MilitaryRationA"),
      };
    },
    { nombres, activos },
  );
}

const COMIDAS_PLANAS = [
  "A7_Skill17",
  "A7_Skill9",
  "A7_Skill10",
  "A7_Skill29",
  "A7_Skill30",
];

test("Rune Strawberry Cake usa el plano más alto y no el 5%", async ({
  page,
}) => {
  await abrirSim(page);
  const base = await marcar(page, COMIDAS_PLANAS, []);
  const cake = await marcar(page, COMIDAS_PLANAS, ["A7_Skill17"]);
  const resentimiento = await marcar(page, COMIDAS_PLANAS, ["A7_Skill9"]);
  const cakeYResentimiento = await marcar(page, COMIDAS_PLANAS, [
    "A7_Skill17",
    "A7_Skill9",
  ]);
  const tasty = await marcar(page, COMIDAS_PLANAS, ["A7_Skill29"]);
  const cakeYTasty = await marcar(page, COMIDAS_PLANAS, [
    "A7_Skill17",
    "A7_Skill29",
  ]);
  const somnolencia = await marcar(page, COMIDAS_PLANAS, ["A7_Skill10"]);
  const cakeYSomnolencia = await marcar(page, COMIDAS_PLANAS, [
    "A7_Skill17",
    "A7_Skill10",
  ]);
  const white = await marcar(page, COMIDAS_PLANAS, ["A7_Skill30"]);
  const cakeYWhite = await marcar(page, COMIDAS_PLANAS, [
    "A7_Skill17",
    "A7_Skill30",
  ]);

  expect(base.cake).toContain("Rune Strawberry Cake [ATK, MATK +5]");
  expect(base.cake).not.toContain("+5%");
  expect(cake.atk - base.atk).toBe(5);
  expect(cake.matk - base.matk).toBe(5);
  expect(resentimiento.atk - base.atk).toBe(20);
  expect(cakeYResentimiento.atk).toBe(resentimiento.atk);
  expect(tasty.atk - base.atk).toBe(15);
  expect(cakeYTasty.atk).toBe(tasty.atk);
  expect(somnolencia.matk - base.matk).toBe(20);
  expect(cakeYSomnolencia.matk).toBe(somnolencia.matk);
  expect(cakeYSomnolencia.atk).toBe(cake.atk);
  expect(white.matk - base.matk).toBe(15);
  expect(cakeYWhite.matk).toBe(white.matk);
});

test("Military Abrasive, Coating y Ration A aplican CRIT, PD y MAX HP", async ({
  page,
}) => {
  await abrirSim(page);
  const base = await page.evaluate(() => {
    window.calc();
    return {
      cri: Number(window.n_A_CRI),
      pd: Number(window.n_A_LUCKY),
      hp: Number(window.n_A_MaxHP),
      abrasivo: !!document.getElementById("XRO_MilitaryAbrasive"),
      enElHuecoDeStat20: (() => {
        const abrasivo = document.getElementById("XRO_MilitaryAbrasive");
        const coating = document.getElementById("XRO_MilitaryCoating");
        const racion = document.getElementById("XRO_MilitaryRationA");
        const candy = document.getElementById("XRO_WitchsCandy");
        const agimat = document.getElementById("XRO_AgimatDemon");
        const lucky = document.querySelector("[name=A7_Skill37]");
        const mega = document.querySelector("[name=A7_Skill42]");
        const tyr = document.querySelector("[name=A7_Skill46]");
        const ginger = document.querySelector("[name=A7_Skill44]");
        const regen = document.querySelector("[name=A7_Skill45]");
        const header = lucky?.closest("tr")?.cells[1];
        if (
          !abrasivo ||
          !coating ||
          !racion ||
          !candy ||
          !header ||
          !mega ||
          !tyr ||
          !ginger ||
          !regen
        ) {
          return false;
        }
        const mismaFila = (control, celdaId) =>
          control.closest("tr") === document.getElementById(celdaId)?.closest("tr");
        return (
          header.textContent.includes("Custom Added") &&
          !header.textContent.includes("Stat+20") &&
          abrasivo.closest("td")?.id === "EN741" &&
          coating.closest("td")?.id === "EN747" &&
          racion.closest("td")?.id === "EN748" &&
          candy.closest("td")?.id === "EN750" &&
          agimat.closest("td")?.id === "EN749" &&
          mismaFila(mega, "EN741") &&
          mismaFila(tyr, "EN747") &&
          mismaFila(ginger, "EN748") &&
          mismaFila(regen, "EN749")
        );
      })(),
    };
  });
  expect(base.abrasivo).toBe(true);
  expect(base.enElHuecoDeStat20).toBe(true);

  const conComida = await page.evaluate(() => {
    for (const id of [
      "XRO_MilitaryAbrasive",
      "XRO_MilitaryCoating",
      "XRO_MilitaryRationA",
    ]) {
      const campo = document.getElementById(id);
      campo.checked = true;
      campo.dispatchEvent(new Event("change", { bubbles: true }));
    }
    window.calc();
    return {
      cri: Number(window.n_A_CRI),
      pd: Number(window.n_A_LUCKY),
      hp: Number(window.n_A_MaxHP),
    };
  });

  expect(conComida.cri - base.cri).toBe(30);
  expect(conComida.pd - base.pd).toBe(20);
  expect(conComida.hp).toBeCloseTo(base.hp * 1.05, 5);
});

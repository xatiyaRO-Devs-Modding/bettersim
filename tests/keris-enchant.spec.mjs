import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

const KERIS = "13067";

async function poner(page, campos) {
  await page.evaluate((campos) => {
    for (const [nombre, valor] of campos) {
      const control = document.forms.calcForm.elements.namedItem(nombre);
      control.value = String(valor);
      if (control.value !== String(valor)) {
        throw new Error(`${nombre} no admite ${valor}`);
      }
      control.dispatchEvent(new Event("change", { bubbles: true }));
    }
    window.calc();
  }, Object.entries(campos));
}

/** Pone en el select la opción con ese texto. */
async function encantar(page, nombre, texto) {
  await page.selectOption(`#XRO_${nombre}`, { label: texto });
}

const leer = (page) =>
  page.evaluate(() => ({
    str: window.n_A_STR,
    dex: window.n_A_DEX,
    hp: window.n_A_MaxHP,
    dano: Number(window.Last_DMG_A[1]),
  }));

test("la Keris tiene dos enchants debajo de las cartas", async ({ page }) => {
  await abrirBuild(page, "#");
  await poner(page, { A_JOB: 8, A_BaseLV: 99, A_STR: 90 });
  const filas = page.locator(".xro-keris-row:visible");
  await expect(filas).toHaveCount(0);

  await poner(page, { A_weapon1: KERIS });
  await expect(filas).toHaveCount(2);
  const antes = await leer(page);
  await encantar(page, "kerisRight1", "STR+3");
  await encantar(page, "kerisRight2", "STR+3");
  const despues = await leer(page);
  expect(despues.str).toBe(antes.str + 6);
  expect(despues.dano).toBeGreaterThan(antes.dano);

  await encantar(page, "kerisRight1", "DEX+2");
  await encantar(page, "kerisRight2", "MaxHP+500");
  const otros = await leer(page);
  expect(otros.str).toBe(antes.str);
  expect(otros.dex).toBe(antes.dex + 2);
  expect(otros.hp).toBeGreaterThanOrEqual(antes.hp + 500);

  // Otra arma quita los enchants.
  await poner(page, { A_weapon1: 0 });
  await expect(filas).toHaveCount(0);
  await poner(page, { A_weapon1: KERIS });
  await expect(page.locator("#XRO_kerisRight1")).toHaveValue("0");
});

test("la Keris solo deja la primera carta", async ({ page }) => {
  await abrirBuild(page, "#");
  await poner(page, { A_JOB: 8, A_BaseLV: 99, A_STR: 90 });
  const carta = (n) => page.locator(`select[name="A_weapon1_card${n}"]`);
  // Andre Card: ATK +20.
  const andre = await page.evaluate(() =>
    String(Object.values(window.Item.j_Items.cards).find((c) => c.name_japanese === "Andre Card").id),
  );
  await poner(page, { A_weapon1: 1201 });
  await poner(page, { A_weapon1_card2: andre });
  await poner(page, { A_weapon1: KERIS });
  await expect(carta(1)).toBeVisible();
  for (const n of [2, 3, 4]) {
    await expect(carta(n)).toBeHidden();
    await expect(carta(n)).toHaveValue("0");
  }
  const sinCarta = await leer(page);
  // Aunque algo la vuelva a poner (atajo de cartas, URL vieja), no cuenta.
  await poner(page, { A_weapon1_card2: andre });
  expect((await leer(page)).dano).toBe(sinCarta.dano);
  await poner(page, { A_weapon1_card1: andre });
  expect((await leer(page)).dano).toBeGreaterThan(sinCarta.dano);

  await poner(page, { A_weapon1: 1201 });
  await expect(carta(2)).toBeVisible();
});

test("cada mano suma solo sus enchants y se guardan", async ({ page }) => {
  await abrirBuild(page, "#");
  await poner(page, { A_JOB: 8, A_BaseLV: 99 });
  await poner(page, { A_weapon1: KERIS });
  await poner(page, { A_weapon2: KERIS });
  await expect(page.locator(".xro-keris-row:visible")).toHaveCount(4);

  const antes = await leer(page);
  await encantar(page, "kerisRight1", "STR+1");
  await encantar(page, "kerisLeft2", "STR+2");
  expect((await leer(page)).str).toBe(antes.str + 3);

  const datos = await page.evaluate(() => window.SaveDataToArray());
  await encantar(page, "kerisRight1", "(Enchant)");
  await encantar(page, "kerisLeft2", "(Enchant)");
  await page.evaluate((datos) => {
    window.LoadDataFromArray(datos);
    window.calc();
  }, datos);
  await expect(page.locator("#XRO_kerisRight1 option:checked")).toHaveText("STR+1");
  await expect(page.locator("#XRO_kerisLeft2 option:checked")).toHaveText("STR+2");
  expect((await leer(page)).str).toBe(antes.str + 3);
});

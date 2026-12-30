import { readFileSync } from "node:fs";
import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Hunter con VIT 17 e INT 24 totales, arco y sin escudo.
const HUNTER = readFileSync(
  new URL("fixtures/beast-bane-str.json", import.meta.url),
  "utf8",
).match(/https:\/\/www\.xatiyaro\.net\/sim\/#[^"]+/)[0];
const OTRA_BUILD = readFileSync(
  new URL("fixtures/asura.json", import.meta.url),
  "utf8",
).match(/https:\/\/www\.xatiyaro\.net\/sim\/#[^"]+/)[0];
const CUSTOM_PLAYER = "550";
const BANGUNGOT = "586";

const elegirEnemigo = (page, id) =>
  page.evaluate((valor) => {
    const form = document.forms.calcForm;
    form.ENEMY_SORT2.value = "0";
    window.EnemySort();
    form.B_Enemy.value = valor;
    window.Bskill();
    window.calc();
  }, id);

const campo = (page, donde, nombre) =>
  page.locator(`${donde} [data-campo=${nombre}]`);

async function escribir(locator, valor) {
  await locator.fill(String(valor));
  await locator.blur();
}

/** Añade un consumible al panel y devuelve su fila. */
async function anadir(page, panel, id) {
  await page.locator(`${panel} .xro-anadir`).click();
  const fila = page
    .locator(`${panel} tr`)
    .filter({ has: page.locator("[data-campo=consumible]") })
    .last();
  await fila.locator("[data-campo=consumible]").selectOption(String(id));
  return fila;
}

const abrirPoteo = (page) =>
  page.locator("#XRO_Poteo td.subheader").first().click();

/** Todo lo que el usuario tiene puesto y ve, sin los paneles nuevos. */
const fotoDeLaPagina = (page) =>
  page.evaluate(() => {
    const visible = (id) => document.getElementById(id).innerText;
    return {
      datos: JSON.stringify(window.SaveDataToArray().slice(0, 959)),
      stats: visible("t_stats"),
      pestana: visible("A_KakutyouSel") + visible("A_KakutyouData"),
      valores: [...document.forms.calcForm.elements]
        .filter((uno) => uno.name && !uno.closest("#XRO_Aguante, #XRO_Poteo"))
        .map((uno) => `${uno.name}=${uno.value}/${uno.checked}`),
    };
  });

async function activarRival(page) {
  await elegirEnemigo(page, CUSTOM_PLAYER);
  await page.locator("#XRO_RivalActivo").check();
  await expect(page.locator("#XRO_RivalPanel")).toBeVisible();
}

const enElRival = (page, nombre) =>
  page.locator(`#XRO_RivalEspejo [aria-label="Custom Player ${nombre}"]`);

const danoMedio = (page) =>
  page.evaluate(() => {
    window.calc();
    return window.InnStr.slice(0, 3).map((texto) => parseInt(texto, 10));
  });

test.describe("Poteo", () => {
  test("el panel va debajo de Additional Effects", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    const arriba = (id) =>
      page.evaluate(
        (uno) => document.getElementById(uno).getBoundingClientRect(),
        id,
      );
    const adicionales = await arriba("ID_ETC");
    expect((await arriba("XRO_Poteo")).top).toBeGreaterThanOrEqual(
      adicionales.bottom,
    );
  });

  // Valores de pc_itemheal, AM_POTIONPITCHER y CR_SLIMPITCHER (Hercules
  // pre-re) hechos a mano con VIT 17: 325 * 201 / 100 = 653, etc.
  test("cura de los consumibles y de los pitchers", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await expect(page.locator("#XRO_Poteo .xro-poteo")).toBeHidden();
    await abrirPoteo(page);

    const helado = await anadir(page, "#XRO_Poteo", 536);
    await expect(helado).toContainText("140~194 HP");
    await expect(helado).toContainText("3.33");

    const slim = await anadir(page, "#XRO_Poteo", 547);
    await expect(slim).toContainText("435~542 HP");
    await slim.locator("[data-campo=rango]").selectOption("1");
    await expect(slim).toContainText("653~814 HP");
    await slim.locator("[data-campo=rango]").selectOption("2");
    await expect(slim).toContainText("871~1,085 HP");
    // Dos a la vez se reparten los usos.
    await expect(slim).toContainText("1.67");

    const uva = await anadir(page, "#XRO_Poteo", 533);
    await expect(uva).toContainText("22~37 SP");

    const pp = page.locator("#XRO_Poteo [data-skill=pp]");
    await escribir(pp.locator("[data-campo=cuantos]"), 1);
    await expect(pp).toContainText("826~1,030 HP");
    await expect(pp).toContainText("2.00");
    await pp.locator("[data-campo=lv]").selectOption("5");
    await expect(pp).toContainText("118~177 SP");

    const lanza = page.locator("#XRO_Poteo [data-skill=slim]");
    await escribir(lanza.locator("[data-campo=cuantos]"), 2);
    await expect(lanza).toContainText("1,306~1,628 HP");
    // Cast 1 - 99/150 = 0,34 s más 1 s de delay, entre dos.
    await expect(lanza).toContainText("1.49");
    // La VIT es siempre la del personaje: aquí, 100 en total.
    await expect(
      page.locator("#XRO_Poteo").locator("[data-campo=vit], [data-campo=int]"),
    ).toHaveCount(0);
    await page.evaluate(() => {
      const { A_VIT } = document.forms.calcForm;
      A_VIT.value = String(100 - (window.n_A_VIT - window.n_A_BaseVIT));
      A_VIT.dispatchEvent(new Event("change", { bubbles: true }));
      window.calc();
    });
    await expect(lanza).toContainText("2,925~3,645 HP");
    // Con Bragi al 100 % manda la animación: ASPD 150 son 0,5 s.
    await escribir(lanza.locator("[data-campo=retardo]"), 100);
    await expect(lanza).toContainText("2.38");
  });

  test("la espera propia de un consumible deja sitio a los demás", async ({
    page,
  }) => {
    await abrirBuild(page, HUNTER);
    await abrirPoteo(page);
    const te = await anadir(page, "#XRO_Poteo", 11525);
    await expect(te).toContainText("0.20");
    const helado = await anadir(page, "#XRO_Poteo", 536);
    await expect(helado).toContainText("3.13");
  });

  test("cuántos enemigos iguales se aguantan", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await elegirEnemigo(page, "1"); // Archer Skeleton
    await page.locator("#XRO_ConSkills").uncheck();
    await abrirPoteo(page);
    await anadir(page, "#XRO_Poteo", 536);
    const celda = page.locator("#XRO_AguanteCuantos td").first();
    await expect(celda).toHaveText(/^\d+/);
    await escribir(page.locator("#XRO_IntervaloEnemigo"), 0.2);
    await expect(page.locator("#XRO_IntervaloOrigen")).toContainText("yours");
    await expect(celda).toHaveText(/^\d+/);
    const aguanta = parseInt(await celda.textContent(), 10);
    const { cura, porSegundo, puestos } = await page.evaluate((n) => {
      const form = document.forms.calcForm;
      const antes = form.B_num.value;
      const medir = (cuantos) => {
        form.B_num.value = form.B_num.options[cuantos - 1].value;
        window.calc();
        const texto = document.getElementById("B_Ave2Atk").textContent;
        return (cuantos * parseFloat(texto)) / 0.2;
      };
      const porSegundo = [n && medir(n), medir(n + 1)];
      form.B_num.value = antes;
      window.calc();
      const total = document.querySelector("#XRO_Poteo .xro-total");
      return {
        porSegundo,
        puestos: antes,
        cura: Number(total.textContent.match(/([\d,]+) HP\/s/)[1].replace(",", "")),
      };
    }, aguanta);
    expect(aguanta).toBeGreaterThan(0);
    expect(aguanta).toBeLessThan(22);
    expect(porSegundo[0]).toBeLessThanOrEqual(cura + 1);
    expect(porSegundo[1]).toBeGreaterThan(cura - 1);
    // Medirlo no cambia el número de enemigos elegido.
    expect(await page.evaluate(() => document.forms.calcForm.B_num.value)).toBe(
      puestos,
    );
  });
});

test.describe("Custom Player con equipo", () => {
  test("solo se ofrece con el Custom Player, que cuenta como jugador", async ({
    page,
  }) => {
    await abrirBuild(page, HUNTER);
    await elegirEnemigo(page, BANGUNGOT);
    expect(await page.evaluate(() => window.PvP)).toBe(0);
    await expect(page.locator("#XRO_RivalCasilla")).toBeHidden();
    await elegirEnemigo(page, CUSTOM_PLAYER);
    expect(await page.evaluate(() => window.PvP)).toBe(1);
    await expect(page.locator("#XRO_RivalCasilla")).toBeVisible();
    await expect(page.locator("#XRO_RivalPanel")).toBeHidden();
  });

  test("editarlo no toca la build propia", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await elegirEnemigo(page, CUSTOM_PLAYER);
    // Con secciones abiertas y otra pestaña de Other Info.
    await page.evaluate(() => {
      for (const seccion of ["BufSW", "Buf7SW", "Buf8SW", "Buf10SW", "IjyouSW"]) {
        window[seccion](1);
      }
      const form = document.forms.calcForm;
      form.A7_Skill36.checked = true;
      form.A2_Skill0.value = "10";
      form.B_IJYOU0.value = "5";
      form.A_Kakutyou.value = "2";
      window.SetOtherInfoTab();
      window.calc();
    });
    await page.waitForTimeout(400);
    const antes = await fotoDeLaPagina(page);
    await page.locator("#XRO_RivalActivo").check();
    expect(await fotoDeLaPagina(page)).toEqual(antes);

    await enElRival(page, "A_JOB").selectOption("27"); // Paladin
    await enElRival(page, "A_VIT").selectOption("99");
    await page
      .locator("#XRO_RivalEspejo td.subheader", { hasText: "Food / Speed" })
      .click();
    await enElRival(page, "A7_Skill43").check(); // All Stats +3
    expect(await fotoDeLaPagina(page)).toEqual(antes);
    await expect(enElRival(page, "A_JOB")).toHaveValue("27");
    await expect(enElRival(page, "A7_Skill43")).toBeChecked();
    await expect(enElRival(page, "A7_Skill36")).not.toBeChecked();
    // Y el enemigo es ese Paladin.
    const suVida = await page
      .locator("#XRO_RivalEspejo [data-xro-id=A_MaxHP]")
      .textContent();
    await expect(page.locator("#B_6")).toHaveText(suVida.trim());
  });

  test("sus resistencias bajan tu daño", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await activarRival(page);
    // Un escudo con ranura y Thara Frog: 30 % menos de jugadores.
    const escudo = await page.evaluate(() => {
      const { items } = window.Item.j_Items;
      return Object.values(items).find(
        ({ name_japanese: nombre, slots }) => nombre === "Guard" && slots === 1,
      ).id;
    });
    await enElRival(page, "A_left").selectOption(String(escudo));
    const sin = await danoMedio(page);
    await enElRival(page, "A_left_card").selectOption({ label: "Thara Frog Card" });
    const con = await danoMedio(page);
    con.forEach((dano, i) => {
      expect(Math.abs(dano - sin[i] * 0.7)).toBeLessThanOrEqual(2);
    });
    // Desmarcarlo deja el Custom Player de siempre.
    await page.locator("#XRO_RivalActivo").uncheck();
    await expect(page.locator("#XRO_RivalPanel")).toBeHidden();
    await expect(page.locator("#B_6")).toHaveText("1");
  });

  test("daño efectivo: lo que le quitas menos lo que potea", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await activarRival(page);
    await page.locator("#XRO_RivalCopiar").click();
    const leer = async (id) => {
      const texto = await page.locator(`#${id} td`).nth(1).textContent();
      return Number(texto.match(/[\d,]+/)[0].replaceAll(",", ""));
    };
    const dps = await leer("XRO_AguanteDano");
    expect(dps).toBeGreaterThan(0);
    await anadir(page, "#XRO_RivalPoteo", 501);
    const cura = await leer("XRO_AguanteCura");
    expect(cura).toBeGreaterThan(200);
    expect(Math.abs((await leer("XRO_AguanteNeto")) - (dps - cura))).toBeLessThanOrEqual(1);
    await expect(page.locator("#XRO_AguanteFin td").nth(1)).toContainText("Dies in");
    // Con slims blancas de TOP10 ya no baja.
    const slim = await anadir(page, "#XRO_RivalPoteo", 547);
    await slim.locator("[data-campo=rango]").selectOption("1");
    await expect(page.locator("#XRO_AguanteNeto td").nth(1)).toContainText(
      "Loses nothing",
    );
  });

  test("se carga pegando su URL", async ({ page, context }) => {
    const suya = await context.newPage();
    await abrirBuild(suya, OTRA_BUILD);
    const stats = (donde, id) =>
      donde.evaluate(
        (selector) =>
          ["A_MaxHP", "A_totalDEF", "A_MDEF", "A_HIT", "A_FLEE", "A_ASPD"].map(
            (nombre) =>
              document.querySelector(selector.replace("*", nombre)).textContent,
          ),
        id,
      );
    const esperado = await stats(suya, "#*");
    await suya.close();

    await abrirBuild(page, HUNTER);
    await activarRival(page);
    const antes = await fotoDeLaPagina(page);
    const url = page.locator("#XRO_RivalUrl");
    await url.fill("https://www.xatiyaro.net/sim/#nada");
    await page.locator("#XRO_RivalCargarUrl").click();
    await expect(page.locator("#XRO_RivalAviso")).toHaveText(
      "That is not a build URL.",
    );
    await url.fill(OTRA_BUILD);
    await url.press("Enter");
    await expect(page.locator("#XRO_RivalAviso")).toHaveText("Build loaded.");
    expect(await stats(page, "#XRO_RivalEspejo [data-xro-id=*]")).toEqual(
      esperado,
    );
    expect(await fotoDeLaPagina(page)).toEqual(antes);
  });

  test("no ensancha la página", async ({ page }) => {
    await page.setViewportSize({ width: 2100, height: 1000 });
    await abrirBuild(page, HUNTER);
    await elegirEnemigo(page, CUSTOM_PLAYER);
    const ancho = () => page.evaluate(() => document.body.offsetWidth);
    const antes = await ancho();
    await page.locator("#XRO_RivalActivo").check();
    await expect(page.locator("#XRO_RivalPanel")).toBeVisible();
    await page.locator("#XRO_RivalCopiar").click();
    for (const titulo of await page
      .locator("#XRO_RivalEspejo td.subheader")
      .filter({ hasText: "click to show)" })
      .allInnerTexts()) {
      await page
        .locator("#XRO_RivalEspejo td.subheader", {
          hasText: titulo.split(/[[(]/)[0].trim(),
        })
        .first()
        .click();
    }
    expect(await ancho()).toBe(antes);
    // Y nada se sale de su recuadro.
    const salidos = await page.evaluate(() => {
      const seccion = document.getElementById("XRO_Aguante");
      const borde = seccion.getBoundingClientRect().right;
      return [...seccion.querySelectorAll("*")]
        .filter((uno) => uno.getBoundingClientRect().right > borde)
        .map((uno) => uno.id || uno.dataset.xroId || uno.tagName);
    });
    expect(salidos).toEqual([]);
  });

  test("se guarda en la build", async ({ page }) => {
    await abrirBuild(page, HUNTER);
    await activarRival(page);
    await enElRival(page, "A_JOB").selectOption("27");
    await enElRival(page, "A_VIT").selectOption("80");
    await anadir(page, "#XRO_RivalPoteo", 536);
    await abrirPoteo(page);
    const mio = await anadir(page, "#XRO_Poteo", 547);
    await mio.locator("[data-campo=rango]").selectOption("1");
    const vida = await page.locator("#B_6").textContent();
    const datos = await page.evaluate(() =>
      JSON.parse(JSON.stringify(window.SaveDataToArray())),
    );

    await page.evaluate(() => {
      window.ResetState();
      window.calc();
    });
    await expect(page.locator("#XRO_Poteo [data-campo=consumible]")).toHaveCount(0);
    await page.evaluate((guardados) => {
      window.LoadDataFromArray(guardados);
      window.calc();
    }, datos);
    await expect(page.locator("#XRO_RivalActivo")).toBeChecked();
    await expect(enElRival(page, "A_VIT")).toHaveValue("80");
    await expect(page.locator("#B_6")).toHaveText(vida);
    await expect(
      page.locator("#XRO_RivalPoteo [data-campo=consumible]"),
    ).toHaveValue("536");
    await expect(page.locator("#XRO_Poteo [data-campo=rango]")).toHaveValue("1");
    expect(
      await page.evaluate(() => JSON.parse(JSON.stringify(window.SaveDataToArray()))),
    ).toEqual(datos);
  });
});

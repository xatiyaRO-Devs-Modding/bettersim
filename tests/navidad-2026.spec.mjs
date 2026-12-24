import { test, expect } from "@playwright/test";
import { abrirBuild } from "./helpers/sim.mjs";

// Christmas 2026 Headgear Box (parche 121). Los porcentajes esperados salen del
// texto de cada ítem, calculados a mano. No están medidos en el servidor.

const ORC_HERO = "Orc Hero";

test.beforeEach(async ({ page }) => {
  await abrirBuild(page, "#");
});

/** Rellena el formulario (en orden) y devuelve lo calculado. */
async function calcular(page, { job, arma, campos = {}, costumes = {}, skill, enemigo }) {
  await page.evaluate(
    ({ job, arma, campos, costumes, skill, enemigo }) => {
      const form = document.forms.calcForm;
      const poner = (control, valor, nombre) => {
        // null: la primera opción, que es la de "sin equipo".
        valor ??= control.options[0].value;
        control.value = String(valor);
        if (control.value !== String(valor)) {
          throw new Error(`${nombre} no admite ${valor}`);
        }
        control.dispatchEvent(new Event("change", { bubbles: true }));
      };
      if (job) {
        const opcion = [...form.A_JOB.options].find((o) => o.text === job);
        if (!opcion) {
          throw new Error(`No existe el job ${job}`);
        }
        poner(form.A_JOB, opcion.value, "A_JOB");
      }
      if (enemigo) {
        const fila = window.Monster.m_Monster.find((m) => m?.[1] === enemigo);
        poner(form.B_Enemy, fila[0], "B_Enemy");
      }
      if (arma !== undefined) {
        // Un arma de ese tipo sin bonos propios.
        const opcion = [...form.A_weapon1.options].find((o) => {
          const item = window.Item.j_Items.items[o.value];
          return item?.type === 4 && item.subtype === arma && !item.script && item.atk > 0;
        });
        if (!opcion) {
          throw new Error(`No hay arma del tipo ${arma}`);
        }
        poner(form.A_weapon1, opcion.value, "A_weapon1");
      }
      for (const [nombre, valor] of Object.entries(campos)) {
        poner(form.elements.namedItem(nombre), valor, nombre);
      }
      window.XRO_pruebaCostumes = costumes;
      if (skill) {
        poner(form.A_ActiveSkill, skill[0], "A_ActiveSkill");
        poner(form.A_ActiveSkillLV, skill[1], "A_ActiveSkillLV");
      }
    },
    { job, arma, campos, costumes, skill, enemigo },
  );
  // El cambio de job refresca los costumes en un setTimeout.
  await page.waitForTimeout(100);
  return page.evaluate(() => {
    for (const [hueco, id] of Object.entries(window.XRO_pruebaCostumes)) {
      const select = document.getElementById(`XRO_Costume_${hueco}`);
      select.value = String(id);
      if (select.value !== String(id)) {
        throw new Error(`Costume ${hueco} no admite ${id}`);
      }
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    window.calc();
    return {
      dano: [...window.Last_DMG_A].map(Number),
      porGolpe: [...window.Last_DMG_B].map(Number),
      critico: [...window.n_A_CriATK].map(Number),
      matk: [...window.n_A_MATK].map(Number),
      matkTexto: document.getElementById("A_MATK").textContent,
      size: window.wCSize,
      dex: window.n_A_DEX,
      luk: window.n_A_LUK,
      crit: window.n_A_CRI,
      hp: window.n_A_MaxHP,
      statusAtk: window.n_A_ATK,
      enemigo: { ele: window.n_B[3], def: window.n_B[14], mdef: window.n_B[15] },
      resAgua: Number(window.Etc.GetValueByElement(window.n_tok[51], 1)) || 0,
      weaponElement: window.n_A_Weapon_element,
    };
  });
}

const mas = (valores, pct) =>
  valores.map((v) => Math.floor((v * (100 + pct)) / 100));

const NIVEL = { A_BaseLV: 99, A_JobLV: 50 };

test("los ítems nuevos están en sus desplegables", async ({ page }) => {
  await calcular(page, { job: "High Wizard", campos: NIVEL });
  const opciones = await page.evaluate(() => {
    const form = document.forms.calcForm;
    const ids = (s) => [...s.options].map((o) => Number(o.value));
    const costume = (h) => ids(document.getElementById(`XRO_Costume_${h}`));
    return {
      superior: ids(form.A_head1),
      medio: ids(form.A_head2),
      cSuperior: costume("upper"),
      cMedio: costume("middle"),
      cInferior: costume("lower"),
    };
  });
  expect(opciones.superior).toEqual(expect.arrayContaining([30319, 30320]));
  expect(opciones.medio).toEqual(expect.arrayContaining([30317, 30318]));
  expect(opciones.cSuperior).toEqual(
    expect.arrayContaining([30321, 30322, 30323, 30324, 30325]),
  );
  expect(opciones.cMedio).toContain(30315);
  expect(opciones.cInferior).toContain(30316);
});

test("Azure Oath: +1% por cada 3 de Crit, tope 3% por refine", async ({ page }) => {
  const base = { ...NIVEL, A_STR: 90, A_DEX: 60, A_LUK: 99, A_head1: 30320 };
  const cero = await calcular(page, {
    job: "Lord Knight",
    campos: { ...base, A_HEAD_REFINE: 0 },
    enemigo: ORC_HERO,
  });
  const cuatro = await calcular(page, { campos: { A_HEAD_REFINE: 4 } });
  const diez = await calcular(page, { campos: { A_HEAD_REFINE: 10 } });
  expect(cuatro.crit - cero.crit).toBeCloseTo(4, 5);
  expect(diez.crit - cero.crit).toBeCloseTo(10, 5);
  const pct = (refine) =>
    Math.min(3 * refine, Math.floor((1 + cero.luk / 3 + refine) / 3));
  expect(pct(4)).toBe(12);
  expect(cuatro.dano).toEqual(mas(cero.dano, pct(4)));
  expect(diez.dano).toEqual(mas(cero.dano, pct(10)));
  // El crítico del ataque básico también cuenta.
  expect(diez.critico).toEqual(mas(cero.critico, pct(10)));
});

test("Azure Oath: entra en Asura y no en el crítico de Sharp Shooting", async ({
  page,
}) => {
  const campos = { ...NIVEL, A_STR: 90, A_DEX: 60, A_INT: 50, A_LUK: 99, A_head1: 30320 };
  const asura = (refine) =>
    calcular(page, {
      job: "Champion",
      campos: { ...campos, A_HEAD_REFINE: refine },
      skill: [321, 5],
      enemigo: ORC_HERO,
    });
  const a0 = await asura(0);
  const a4 = await asura(4);
  expect(a0.dano[0]).toBeGreaterThan(1000);
  expect(a4.dano).toEqual(mas(a0.dano, 12));

  const sharp = (refine) =>
    calcular(page, {
      job: "Sniper",
      arma: 11, // arco
      campos: { ...campos, A_HEAD_REFINE: refine },
      skill: [272, 5],
      enemigo: ORC_HERO,
    });
  const s0 = await sharp(0);
  const s4 = await sharp(4);
  expect(s4.critico).toEqual(s0.critico);
  expect(s4.dano).toEqual(mas(s0.dano, 12));
});

test("Horns of Aries: penalización por tamaño y MATK mínimo", async ({ page }) => {
  const campos = { ...NIVEL, A_STR: 90, A_DEX: 90, A_INT: 99 };
  const conDaga = (extra) =>
    calcular(page, {
      job: "Assassin Cross",
      arma: 1,
      campos: { ...campos, ...extra },
      enemigo: ORC_HERO, // Large: la daga hace el 50%.
    });
  const sin = await conDaga({ A_head2: 30318 });
  expect(sin.size).toBe(0.5);
  const con = await conDaga({ A_head2: 30317 });
  expect(con.size).toBeCloseTo(0.68, 6);
  // 44 de STR son dos tramos de 15: 12% de la mitad perdida.
  expect((await conDaga({ A_head2: 30317, A_STR: 44 })).size).toBeCloseTo(0.56, 6);
  // Al quitarlo, la tabla vuelve a su valor.
  expect((await conDaga({ A_head2: 30318, A_STR: 90 })).size).toBe(0.5);

  // El arco (75% en Large) usa la DEX base, no la STR.
  const arco = await calcular(page, {
    job: "Sniper",
    arma: 11, // arco
    campos: { ...NIVEL, A_STR: 1, A_DEX: 90, A_head2: 30317 },
    enemigo: ORC_HERO,
  });
  expect(arco.size).toBeCloseTo(0.84, 6);

  const mago = (int, casco) =>
    calcular(page, {
      job: "High Wizard",
      campos: { ...NIVEL, A_INT: int, A_head2: casco },
    });
  for (const [base, tramos] of [[99, 12], [66, 8], [32, 0]]) {
    const antes = (await mago(base, 30318)).matkTexto.split("~").map(Number);
    const despues = (await mago(base, 30317)).matkTexto.split("~").map(Number);
    // MATK +3% sobre el mínimo y el máximo sin equipo.
    const min = Math.floor(antes[0] * 1.03);
    const max = Math.floor(antes[1] * 1.03);
    expect(despues).toEqual([min + Math.floor(((max - min) * tramos) / 100), max]);
  }
});

test("Appraiser's Shades: DEF y MDEF del objetivo entre 11", async ({ page }) => {
  const fisico = (costumes, skill = [6, 10]) =>
    calcular(page, {
      job: "Lord Knight",
      arma: 2,
      campos: { ...NIVEL, A_STR: 90, A_DEX: 60 },
      costumes,
      skill,
      enemigo: ORC_HERO,
    });
  const sin = await fisico({ middle: 0 });
  const con = await fisico({ middle: 30315 });
  const pct = Math.floor(sin.enemigo.def / 11);
  expect(pct).toBeGreaterThan(0);
  expect(con.dano).toEqual(mas(sin.dano, pct));

  // Magnum Break es de fuego: no toma el elemento del arma.
  const magnumSin = await fisico({ middle: 0 }, [7, 10]);
  const magnumCon = await fisico({ middle: 30315 }, [7, 10]);
  expect(magnumCon.dano).toEqual(magnumSin.dano);

  const magia = (costumes) =>
    calcular(page, {
      job: "High Wizard",
      campos: { ...NIVEL, A_INT: 99 },
      costumes,
      skill: [51, 10],
      enemigo: ORC_HERO,
    });
  const mSin = await magia({ middle: 0 });
  const mCon = await magia({ middle: 30315 });
  const mPct = Math.floor(mSin.enemigo.mdef / 11);
  expect(mPct).toBeGreaterThan(0);
  expect(mCon.porGolpe).toEqual(mas(mSin.porGolpe, mPct));
});

test("Cat Ear Receivers: set con el visor y resistencia de equipo", async ({
  page,
}) => {
  const hechizo = (refine, visor, enemigo, casco = 30319) =>
    calcular(page, {
      job: "High Wizard",
      campos: { ...NIVEL, A_INT: 99, A_head1: casco, A_HEAD_REFINE: refine },
      costumes: { middle: visor },
      skill: [54, 10], // Cold Bolt
      enemigo,
    });
  // Contra tierra no hay resistencia: solo el set, más el 5% del visor.
  const base = await hechizo(7, 0, ORC_HERO);
  const seis = await hechizo(6, 30294, ORC_HERO);
  const siete = await hechizo(7, 30294, ORC_HERO);
  expect(Math.floor(base.enemigo.ele / 10)).toBe(2);
  expect(seis.porGolpe).toEqual(mas(base.porGolpe, 5 + 12));
  expect(siete.porGolpe).toEqual(seis.porGolpe);
  expect(siete.resAgua).toBe(14);
  // Con el visor de otro elemento el set no sube el daño de agua.
  const pyro = await hechizo(7, 30296, ORC_HERO);
  expect(pyro.porGolpe).toEqual(base.porGolpe);

  // Objetivo de agua: el set da 20% de resistencia a +10, o sea +4%.
  const agua = await page.evaluate(
    () =>
      window.Monster.m_Monster.find((m) => m && m[3] === 11 && m[15] < 20 && m[19] === 0)[1],
  );
  const bolt = (refine, visor) =>
    calcular(page, {
      job: "High Wizard",
      campos: { ...NIVEL, A_INT: 99, A_head1: 30319, A_HEAD_REFINE: refine },
      costumes: { middle: visor },
      skill: [56, 10], // Lightning Bolt: el visor de agua no lo sube.
      enemigo: agua,
    });
  const sinVisor = await bolt(10, 0);
  const conVisor = await bolt(10, 30294);
  expect(sinVisor.enemigo.ele).toBe(11);
  expect(conVisor.porGolpe).toEqual(mas(sinVisor.porGolpe, 4));
});

test("stats planos, y Cool Cat Nap ocupa también el medio", async ({ page }) => {
  const campos = { ...NIVEL, A_STR: 50, A_VIT: 50 };
  const nada = await calcular(page, { job: "Lord Knight", campos });
  const prismaticos = await calcular(page, { campos: { A_head2: 30318 } });
  expect(prismaticos.dex - nada.dex).toBe(1);
  const cascos = await calcular(page, { campos: { A_head2: null, A_head1: 30319 } });
  expect(cascos.dex - nada.dex).toBe(3);

  const sinZorro = await calcular(page, { campos: { A_head1: null } });
  const zorro = await calcular(page, { costumes: { lower: 30316 } });
  expect(zorro.hp - sinZorro.hp).toBe(300);
  expect(zorro.statusAtk - sinZorro.statusAtk).toBe(5);
  expect(zorro.matk[0] - sinZorro.matk[0]).toBe(5);

  await calcular(page, { costumes: { middle: 30315, upper: 30322 } });
  const medio = page.locator("#XRO_Costume_middle");
  await expect(medio).toBeDisabled();
  await expect(medio).toHaveValue("0");
  await calcular(page, { costumes: { upper: 0 } });
  await expect(medio).toBeEnabled();
});

test("se guardan y se cargan con la build", async ({ page }) => {
  await calcular(page, {
    job: "High Wizard",
    campos: { ...NIVEL, A_INT: 99, A_head1: 30319, A_HEAD_REFINE: 8, A_head2: 30317 },
    costumes: { middle: 30294, lower: 30316 },
    skill: [54, 10],
    enemigo: ORC_HERO,
  });
  const [antes, despues] = await page.evaluate(() => {
    const form = document.forms.calcForm;
    const leer = () => [
      form.A_head1.value,
      form.A_head2.value,
      document.getElementById("XRO_Costume_middle").value,
      document.getElementById("XRO_Costume_lower").value,
      [...window.Last_DMG_A],
    ];
    const data = JSON.parse(JSON.stringify(window.SaveDataToArray()));
    const antes = leer();
    form.A_head1.selectedIndex = 0;
    form.A_head2.selectedIndex = 0;
    document.getElementById("XRO_Costume_middle").value = "0";
    document.getElementById("XRO_Costume_lower").value = "0";
    window.calc();
    window.LoadDataFromArray(data);
    window.calc();
    return [antes, leer()];
  });
  expect(antes.slice(0, 4)).toEqual(["30319", "30317", "30294", "30316"]);
  expect(despues).toEqual(antes);
});

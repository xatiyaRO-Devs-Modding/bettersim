import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/arco-sniper.json", import.meta.url), "utf8"),
);

async function leerEstado(page) {
  return page.evaluate(() => ({
    monstruo: window.n_B[1],
    skill: document.forms.calcForm.A_ActiveSkill.value,
    nivel: document.forms.calcForm.A_ActiveSkillLV.value,
  }));
}

// Los golpes de la replay son una muestra: tienen que caber en el mín/máx del
// sim y su media tiene que coincidir con la del sim.
for (const caso of fixture.casos) {
  test(`${caso.id}: ${caso.arma} contra ${caso.monstruo} (${caso.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await leerEstado(page)).toEqual({
      monstruo: caso.monstruo,
      skill: caso.skill,
      nivel: caso.nivel,
    });
    expect(dano.min).toBeLessThanOrEqual(caso.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.max);
    expect(Math.abs(dano.avg - caso.media)).toBeLessThanOrEqual(3);
  });
}

// battle_calc_base_damage2 con flag&1: ATK máximo del arma y flecha entera. Con
// +5 en un arma de nivel 3 no hay over-refine, así que el crítico es fijo.
test("Sharp Shooting: el crítico es fijo y vale lo de la replay", async ({
  page,
}) => {
  const { critico: caso } = fixture;
  await abrirBuild(page, caso.url);
  const dano = await leerDano(page);
  const critico = await page.evaluate(() => ({
    valores: [...window.n_A_CriATK],
    pantalla: document.getElementById("CRIATK").textContent,
  }));

  expect(await leerEstado(page)).toEqual({
    monstruo: caso.monstruo,
    skill: caso.skill,
    nivel: caso.nivel,
  });
  expect(critico.valores).toEqual(Array(3).fill(caso.critico.dano));
  expect(critico.pantalla).toContain(`${caso.critico.dano}~${caso.critico.dano}`);
  expect(dano.min).toBeLessThanOrEqual(caso.normal.min);
  expect(dano.max).toBe(caso.normal.max);
});

// Arma de 105 de ATK: pasado 100 se multiplica por sí misma, también en el
// crítico y con Impositio dentro. True Sight va después de redondear el ratio.
for (const caso of fixture.sharpShooting) {
  test(`Sharp Shooting con ${caso.bufos}, ${caso.flecha} (${caso.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);
    const criticos = await page.evaluate(() => [...window.n_A_CriATK]);

    expect(await leerEstado(page)).toEqual({
      monstruo: caso.monstruo,
      skill: caso.skill,
      nivel: caso.nivel,
    });
    expect(criticos).toEqual(Array(3).fill(caso.critico.dano));
    expect({ min: dano.min, max: dano.max }).toEqual(caso.formula);
    expect(dano.min).toBeLessThanOrEqual(caso.normal.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.normal.max);
  });
}

// +21% de ATK y +10% de daño crítico en el equipo: el primero multiplica toda la
// base, flecha incluida, y el segundo va detrás, antes del ratio. Los extremos
// son los de la fórmula con la que salen los 193 golpes de la replay.
for (const caso of fixture.atkPorcentaje.casos) {
  const { replay, skill, nivel } = fixture.atkPorcentaje;
  test(`Sharp Shooting con ATK% contra ${caso.monstruo} (${replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);
    const criticos = await page.evaluate(() => [...window.n_A_CriATK]);

    expect(await leerEstado(page)).toEqual({
      monstruo: caso.monstruo,
      skill,
      nivel,
    });
    expect([criticos[0], criticos[2]]).toEqual([
      caso.critico.min,
      caso.critico.max,
    ]);
    expect({ min: dano.min, max: dano.max }).toEqual(caso.formula);
    expect(dano.min).toBeLessThanOrEqual(caso.normal.min);
    expect(dano.max).toBeGreaterThanOrEqual(caso.normal.max);
  });
}

import { test, expect } from "./helpers/test.mjs";
import { abrirBuild } from "./helpers/sim.mjs";

// Maya's Heirloom Pendant: los números salen del texto del ítem.
const PENDANT = 55635;

/** Daño y stats con esos campos puestos, contra el monstruo que se diga. */
async function calcular(page, campos, enemigo) {
  return page.evaluate(
    ({ campos, enemigo }) => {
      const form = document.forms.calcForm;
      const fila = window.Monster.m_Monster.find((m) => m?.[1] === enemigo);
      const poner = (nombre, valor) => {
        const control = form.elements.namedItem(nombre);
        control.value = String(valor);
        if (control.value !== String(valor)) {
          throw new Error(`${nombre} no admite ${valor}`);
        }
        control.dispatchEvent(new Event("change", { bubbles: true }));
      };
      if (!fila) {
        throw new Error(`No existe el monstruo ${enemigo}`);
      }
      poner("B_Enemy", fila[0]);
      for (const [nombre, valor] of Object.entries(campos)) {
        poner(nombre, valor);
      }
      window.calc();
      return {
        dano: [...window.Last_DMG_A].map(Number),
        dex: window.n_A_DEX,
        recibido: [...window.w_HiDam].map(Number),
        exp: [Number(window.n_B[16]), Number(window.n_B[17])],
      };
    },
    { campos, enemigo },
  );
}

const SKILLS = {
  físico: [{ A_ActiveSkill: 0 }, 1],
  mágico: [{ A_ActiveSkill: 51, A_ActiveSkillLV: 10 }, 10],
};

for (const [tipo, [skill, redondeo]] of Object.entries(SKILLS)) {
  test(`daño ${tipo}: +5% solo en Port Malaya`, async ({ page }) => {
    await abrirBuild(page, "#");
    const base = { A_JOB: 25, A_BaseLV: 99, A_STR: 90, A_INT: 90, ...skill };
    // El DEX +2 del ítem se iguala con stats: lo que quede es el bono de región.
    for (const [enemigo, pct] of [["Jejeling", 5], ["Tiyanak", 5], ["Orc Hero", 0]]) {
      const sin = await calcular(page, { ...base, A_acces1: 326, A_DEX: 52 }, enemigo);
      const con = await calcular(page, { A_DEX: 50, A_acces1: PENDANT }, enemigo);
      expect(con.dex).toBe(sin.dex);
      expect(sin.dano[1]).toBeGreaterThan(50);
      // El redondeo va golpe a golpe: 1 en el básico y 10 en los 10 bolts.
      con.dano.forEach((d, i) => {
        expect(Math.abs(d - (sin.dano[i] * (100 + pct)) / 100)).toBeLessThan(pct ? 2 * redondeo : 1);
      });
      expect(con.recibido[3] / sin.recibido[3]).toBeCloseTo((100 - pct) / 100, 2);
      con.exp.forEach((e, i) => expect(e).toBe(Math.floor((sin.exp[i] * (100 + pct)) / 100)));
    }
  });
}

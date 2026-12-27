import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

const { urlBase } = JSON.parse(
  fs.readFileSync(new URL("./fixtures/builds.json", import.meta.url), "utf8"),
);

// xatiyaro.net/db/item/55503: ATK +1 y HIT +1 cada 3 LUK, MATK +1 por LUK y
// Flee +1 cada 5, una sola vez aunque haya varios.
for (const [pieza, manto, campo] of [
  ["Bayani", "2591", "XRO_BayaniGarmentEnchant"],
  ["Aegir", "20700", "XRO_AegirManteauEnchant"],
]) {
  test(`Good Luck 4 en ${pieza} da sus bonos por LUK`, async ({ page }) => {
    await abrirBuild(page, urlBase);
    const [sin, con] = await page.evaluate(
      ([garment, encantamiento]) => {
        const form = document.forms.calcForm;
        const poner = (nombre, valor) => {
          const elemento = form.elements.namedItem(nombre);
          elemento.value = valor;
          elemento.dispatchEvent(new Event("change", { bubbles: true }));
        };
        const leer = (id) =>
          Number(document.getElementById(id).textContent.match(/\d+/)[0]);
        const medir = (enchant, luk) => {
          poner(encantamiento, enchant);
          form.A_LUK.value = luk;
          window.StAllCalc();
          window.calc();
          return {
            luk: Number(luk) + leer("A_LUKp"),
            atk: leer("A_ATK2"),
            hit: leer("A_HIT"),
            matk: leer("A_MATK"),
          };
        };
        poner("A_shoulder", garment);
        // Good Luck 4 suma 4 de LUK: se compara con la misma LUK total.
        return [medir("0", "64"), medir("55506", "60")];
      },
      [manto, campo],
    );
    expect(con.luk).toBe(sin.luk);
    const cada3 = Math.floor(con.luk / 3);
    expect(con.hit - sin.hit).toBe(cada3);
    // Los % de ATK y MATK del equipo también se aplican a estos bonos.
    expect(con.matk - sin.matk).toBeGreaterThanOrEqual(con.luk);
    expect(con.atk - sin.atk).toBeGreaterThanOrEqual(cada3);
  });
}

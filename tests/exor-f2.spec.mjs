import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { abrirBuild, leerCodigoBetterSim, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "fixtures/exor-f2.json",
    ),
    "utf8",
  ),
);

// Sonic Blow [Soul Linked] de ExorF25PCross13_12. El esperado es el
// mín/máx del minmax de esa replay, sin los golpes sueltos que quedan
// a la mitad del resto.
test.describe.configure({ retries: 0 });

test.describe("la url selecciona el monstruo de Exor F2", () => {
  const vistos = new Set();
  for (const caso of fixture.casos) {
    if (vistos.has(caso.monstruo)) {
      continue;
    }
    vistos.add(caso.monstruo);
    test(`${caso.monstruo} queda elegido al abrir el enlace`, async ({ page }) => {
      await page.goto(caso.url, { waitUntil: "load", timeout: 90_000 });
      await page.addScriptTag({ content: leerCodigoBetterSim() });
      await page.waitForFunction(
        (nombre) =>
          document.forms.calcForm?.B_Enemy?.selectedOptions?.[0]?.text ===
          nombre,
        caso.monstruo,
        { timeout: 15_000 },
      );
      const ficha = await page.evaluate(() => ({
        nombre: window.n_B?.[1] ?? null,
        hp: window.n_B?.[6] ?? null,
        vit: window.n_B?.[7] ?? null,
      }));
      expect(ficha.nombre).toBe(caso.monstruo);
      expect(ficha.hp).toBeGreaterThan(0);
      if (caso.vit !== undefined) {
        expect(ficha.vit).toBe(caso.vit);
      }
    });
  }
});

test.describe("Exor F2 Sonic Blow contra el replay", () => {
  for (const caso of fixture.casos) {
    const { min, avg, max } = caso.esperado;
    test(`${caso.id}: ${caso.monstruo} ${min}/${avg}/${max} (n=${caso.n})`, async ({
      page,
    }) => {
      await abrirBuild(page, caso.url);
      const dano = await leerDano(page);
      const margenDe = (real) => Math.max(1, Math.round(real * 0.01));
      expect(
        Math.abs(dano.min - min),
        `${caso.elemento}${caso.lex ? " + Lex" : ""} InnStr=${JSON.stringify(dano.innStr)} pantalla=${dano.pantallaMax}`,
      ).toBeLessThanOrEqual(margenDe(min));
      expect(Math.abs(dano.max - max), `pantalla=${dano.pantallaMax}`).toBeLessThanOrEqual(margenDe(max));
    });
  }
});

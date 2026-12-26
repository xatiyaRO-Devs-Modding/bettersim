import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  abrirBuild,
  leerDano,
  quitarCostumeMedio,
} from "./helpers/sim.mjs";

const fixtures = JSON.parse(
  readFileSync(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "fixtures/builds.json",
    ),
    "utf8",
  ),
);

test.describe("BetterSim daño min/avg/max", () => {
  for (const caso of fixtures.casos) {
    test(`${caso.id}: ${caso.esperado.min}/${caso.esperado.avg}/${caso.esperado.max}`, async ({
      page,
    }) => {
      await abrirBuild(page, fixtures.urlBase);

      if (caso.quitarCostumeMedio) {
        await quitarCostumeMedio(page);
      }

      const dano = await leerDano(page);

      expect(
        dano,
        `InnStr=${JSON.stringify(dano.innStr)} costumeMiddle=${dano.costumeMiddle}`,
      ).toMatchObject({
        min: caso.esperado.min,
        avg: caso.esperado.avg,
        max: caso.esperado.max,
      });
      expect(dano.pantallaMax).toBe(caso.esperado.pantallaMax);
    });
  }
});

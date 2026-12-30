import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/azure-oath.json", import.meta.url), "utf8"),
);

// Sonic Blow de un Assassin Cross contra Thara Frog. El primer golpe es sin
// Azure Oath y los demás con ella a +9: siempre 6%, con o sin Gloria, Fortune's
// Kiss, Buche de Noel y Military Abrasive.
for (const [indice, caso] of fixture.casos.entries()) {
  const bufos = caso.bufos.join(", ") || "sin bufos";
  test(`${indice + 1}: ${caso.dano}, ${bufos} (${fixture.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[1])).toBe(fixture.monstruo);
    const casco = page.locator("select[name=A_head1]");
    if (indice === 0) {
      await expect(casco).not.toHaveValue("30320");
    } else {
      await expect(casco).toHaveValue("30320");
    }
    expect(dano).toMatchObject({
      min: caso.dano,
      avg: caso.dano,
      max: caso.dano,
      pantallaMax: caso.pantalla,
    });
  });
}

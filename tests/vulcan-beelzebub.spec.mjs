import { test, expect } from "./helpers/test.mjs";
import { readFileSync } from "node:fs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const fixture = JSON.parse(
  readFileSync(
    new URL("./fixtures/vulcan-beelzebub.json", import.meta.url),
    "utf8",
  ),
);

// Arrow Vulcan con látigo. La grabación lleva puesto el Greater Agimat of
// Ancient Spirit, +10 % contra Demon: Beelzebub lo nota y Hell Fly no.
for (const [indice, caso] of fixture.casos.entries()) {
  test(`${indice + 1}: Arrow Vulcan contra ${caso.monstruo} (${fixture.replay})`, async ({
    page,
  }) => {
    await abrirBuild(page, caso.url);
    const dano = await leerDano(page);

    expect(await page.evaluate(() => window.n_B[1])).toBe(caso.monstruo);
    expect(caso.min).toBeGreaterThanOrEqual(dano.min);
    expect(caso.max).toBeLessThanOrEqual(dano.max);
  });
}

test("la casilla del Agimat da +10 % contra Demon y se guarda en el enlace", async ({
  page,
}) => {
  await abrirBuild(page, fixture.casos[0].url);
  const conAgimat = await leerDano(page);

  await page.evaluate(() => window.Buf7SW(1));
  const casilla = page.locator("#XRO_AgimatDemon");
  await expect(casilla).toBeChecked();
  await casilla.uncheck();
  const sinAgimat = await leerDano(page);

  expect(conAgimat.max / sinAgimat.max).toBeCloseTo(1.1, 2);
  expect(await page.evaluate(() => window.SaveDataToArray()[962])).toBe(0);
  await casilla.check();
  expect(await page.evaluate(() => window.SaveDataToArray()[962])).toBe(1);
  expect((await leerDano(page)).max).toBe(conAgimat.max);
});

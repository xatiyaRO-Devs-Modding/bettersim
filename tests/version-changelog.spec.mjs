import { test, expect } from "./helpers/test.mjs";
import { leerCodigoBetterSim, normalizarUrlBuild } from "./helpers/sim.mjs";

test("el Cavi Changelog muestra la @version del script", async ({ page }) => {
  const codigo = leerCodigoBetterSim();
  const version = codigo.match(/^\/\/\s*@version\s+(\S+)/m)[1];

  await page.addInitScript({ content: codigo });
  await page.goto(normalizarUrlBuild("#"), {
    waitUntil: "load",
    timeout: 90_000,
  });

  await expect(page.locator("#XRO_CaviChangelog > summary")).toHaveText(
    `Cavi Changelog ${version}`,
    { timeout: 90_000 },
  );
  await expect(page.locator("#XRO_CaviChangelog")).toHaveAttribute("open", "");
  // Los anteriores, plegados y del más nuevo al más viejo.
  await expect(
    page.locator("#XRO_ChangelogContainer > details:not([open]) > summary"),
  ).toHaveText([
    "Cavi Changelog 0.7.0",
    "Cavi Changelog 0.6.0",
    "Changelog original",
  ]);
});

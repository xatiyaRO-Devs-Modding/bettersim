import { readFileSync } from "node:fs";
import { test, expect } from "./helpers/test.mjs";
import { leerCodigoBetterSim, normalizarUrlBuild } from "./helpers/sim.mjs";

const REGIONES = ["Exor F1", "Exor F2", "Halloween", "Izlude", "Malaya"];
const casoExor = JSON.parse(
  readFileSync(new URL("./fixtures/exor-f2.json", import.meta.url), "utf8"),
).casos[0];

/** Corta las primeras `cortes` descargas de cada archivo y retrasa el resto. */
async function limitarRed(page, patron, { cortes = 0, retraso = 0 }) {
  const pedidos = { total: 0 };
  await page.route(patron, async (route) => {
    pedidos.total += 1;
    if (pedidos.total <= cortes) {
      await route.abort("connectionreset");
      return;
    }
    await new Promise((seguir) => setTimeout(seguir, retraso));
    await route.fallback();
  });
  return pedidos;
}

async function comprobarRegiones(page) {
  await expect(page.locator("#XRO_Costume_middle")).toBeAttached();
  const regiones = await page
    .locator("select[name=ENEMY_SORT2] option")
    .allTextContents();
  expect(regiones).toEqual(expect.arrayContaining(REGIONES));
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript({ content: leerCodigoBetterSim() });
});

for (const [archivo, patron] of [
  ["rocalc", /\/js\/rocalc\.min\.js/],
  ["vendors", /\/js\/vendors\./],
  ["main", /\/js\/main\./],
]) {
  test(`las regiones salen aunque ${archivo} tarde`, async ({ page }) => {
    await limitarRed(page, patron, { retraso: 3000 });
    await page.goto(normalizarUrlBuild("#"));
    await comprobarRegiones(page);
  });

  test(`las regiones salen aunque se corte ${archivo}`, async ({ page }) => {
    const pedidos = await limitarRed(page, patron, { cortes: 1 });
    await page.goto(normalizarUrlBuild("#"));
    await comprobarRegiones(page);
    expect(pedidos.total).toBe(2);
  });
}

test("tras un corte se conserva el monstruo del enlace", async ({ page }) => {
  await limitarRed(page, /\/js\/main\./, { cortes: 1 });
  await page.goto(casoExor.url);
  await comprobarRegiones(page);
  await expect(
    page.locator("select[name=B_Enemy] option:checked"),
  ).toHaveText(casoExor.monstruo);
});

test("si el corte sigue, avisa y deja de recargar", async ({ page }) => {
  const pedidos = await limitarRed(page, /\/js\/main\./, { cortes: Infinity });
  await page.goto(normalizarUrlBuild("#"));
  await expect(page.locator("#XRO_AvisoDeCarga")).toBeVisible();
  expect(pedidos.total).toBe(4);
  await page.waitForTimeout(3000);
  expect(pedidos.total).toBe(4);
});

test("sin red espera a recuperarla para recargar", async ({ page, context }) => {
  const recargas = [];
  page.on("request", (pedido) => {
    if (pedido.isNavigationRequest()) {
      recargas.push(pedido.url());
    }
  });
  await page.route(/\/js\/main\./, async (route) => {
    if (recargas.length > 1) {
      await route.fallback();
      return;
    }
    await context.setOffline(true);
    await route.abort("internetdisconnected");
  });
  await page.goto(normalizarUrlBuild("#"));
  await page.waitForTimeout(3000);
  expect(recargas).toHaveLength(1);
  await context.setOffline(false);
  await comprobarRegiones(page);
  expect(recargas).toHaveLength(2);
});

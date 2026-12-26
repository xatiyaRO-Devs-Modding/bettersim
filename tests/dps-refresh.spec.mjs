import { test, expect } from "./helpers/test.mjs";
import fs from "node:fs";
import { abrirBuild } from "./helpers/sim.mjs";

// Build de Sonic Blow: su límite es el Forced Motion, que se anula con refresh.
const { urlBase } = JSON.parse(
  fs.readFileSync(new URL("./fixtures/builds.json", import.meta.url), "utf8"),
);

const leer = () => {
  const fila = document.getElementById("XRO_DpsRefreshRow");
  const filaDelay = document.getElementById("XRO_DelayRefreshRow");
  const [min, avg, max] = window.w_DMG.map(Number);
  return {
    avg,
    delay: document.getElementById("bSUB2name").textContent,
    wDelay: window.wDelay,
    // Lo que sigue limitando sin el forced motion: animación, input y cast.
    resto: Math.max(
      window.n_Delay[1],
      window.n_Delay[4],
      window.wCast + window.n_Delay[2],
      window.wCast + window.n_Delay[6],
    ),
    visible: !!fila && fila.style.display !== "none",
    texto: fila?.textContent ?? "",
    textoDelay: filaDelay?.textContent ?? "",
    delayVisible: !!filaDelay && filaDelay.style.display !== "none",
    debajoDelDps:
      document.getElementById("AveSecondATK").closest("tr").nextElementSibling ===
        filaDelay && filaDelay.nextElementSibling === fila,
  };
};

test("con Forced Motion muestra el DPS con refresh", async ({ page }) => {
  await abrirBuild(page, urlBase);
  const sonic = await page.evaluate(leer);

  expect(sonic.delay).toContain("Forced Motion");
  expect(sonic.resto).toBeLessThan(sonic.wDelay);
  expect(sonic.visible).toBe(true);
  expect(sonic.debajoDelDps).toBe(true);
  expect(sonic.delayVisible).toBe(true);
  expect(sonic.textoDelay).toBe(
    `Delay (refresh)${Math.floor(1000 * sonic.resto) / 1000} seconds`,
  );
  expect(sonic.texto).toBe(
    `Damage Per Second (refresh)${Math.round((100 / sonic.resto) * sonic.avg) / 100}`,
  );

  // El ataque básico no tiene forced motion: la fila se esconde.
  await page.evaluate(() => {
    document.forms.calcForm.A_ActiveSkill.value = "0";
    window.ClickActiveSkill();
    window.calc();
  });
  const basico = await page.evaluate(leer);
  expect(basico.delay).not.toContain("Forced Motion");
  expect(basico.visible).toBe(false);
  expect(basico.delayVisible).toBe(false);
});

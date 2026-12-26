import { test, expect } from "./helpers/test.mjs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const URL_ESCUDAZOS =
  "https://www.xatiyaro.net/sim/#W0EoMkU3SEg5Q1BBQTM2LChQMjA4TSg0UlIwNjIqMDYyLCEyODAyMio1MkY5Qjk1NDQqNDFBMzAwNTVCMTM4KjMwRjhCMzc1KjI3OSpCMDcwKDQ1ODgsN0I0OTUqMDlFN0I2Ni0yNzI5KjE4RShDTFBLMShDNk0hMSkpKSlLNUcpMTA3RSFMMEREREQsLTM4Rk4wfjE4NydHKSEtSktKKSkpKSEtSSxTU1EuSUcpKSkpKSkpKSkpKSkpKSkpKSkpKSkhISg5MCEtMzAyMi0tNDgzRjU1NTBOLTBdIUxLMEchISEqLDRLKC5PUU9QLEIsMkMzLER+MCdFNyxGNCxHLClIKDk5LEkwRH4xMCdKMS0yLTJDSy0oTC0tLU0sMU41LE9lLFBBMVFmYWxzUjExMSpTdHJ1LgFTUlFQT05NTEtKSUhHRkVEQ0JBLi0qKSghXw==";

test("Shield Boomerang Strouf x2 + Anacondaq x2: mínimo 7296", async ({
  page,
}) => {
  await abrirBuild(page, URL_ESCUDAZOS);
  const dano = await leerDano(page);
  const def = await page.evaluate(() => ({
    vit: window.n_B[7],
    min: window.n_B[23],
    max: window.n_B[24],
    weight: document.forms.calcForm.SkillSubNum?.value,
  }));

  expect(def).toMatchObject({ vit: 55, min: 55, max: 59, weight: "180" });
  expect(dano.min).toBe(7296);
  expect(dano.avg).toBe(7301);
  expect(dano.max).toBe(7305);
});

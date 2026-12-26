import { test, expect } from "./helpers/test.mjs";
import { leerCodigoBetterSim } from "./helpers/sim.mjs";

const HASH =
  "#Wy4pMkU3KUcpRzNGLjhFRTM4LC4xLjEyNjRIRDE0RDE0RDIwRTQyMEUtLTE4NzI4LDQ0MS5GQzJKNDI2OSxDMkpDKicxNTA2LjQzM0YpMjA3MEQ1ODgsRjI0SzQ0SjdBQSwtJ0lJKipJKikuLUxJMSgtMS0xKDFKTDEhTC4qKCgoIS0nMTJHKCkzODhIJzU1NCwhJy4oKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCEuMi4yNEg2SEYzNiw0LilDMTc2LCc5MCFDMjIpQzFLQjMsQjMsNDhLNTU1MDYsQkQ4SzQ4OTVdIS0tTCkoISEpMCwqNSwtJycuMSxBLDI4NTJEMDc5QjU1NjRDMzBEKTRFMixGNyxHOTksSCwxSTEpSjMqSzkqTC0pAUxLSklIR0ZFRENCQS4tKikoJyFf";

test("la build de la URL carga y el hash sigue en la barra", async ({ page }) => {
  await page.addInitScript({ content: leerCodigoBetterSim() });
  await page.goto(`https://www.xatiyaro.net/sim/${HASH}`, {
    waitUntil: "load",
    timeout: 90_000,
  });
  await page.waitForFunction(
    () =>
      typeof window.calc === "function" &&
      !!document.getElementById("XRO_Costume_middle") &&
      !!document.forms.calcForm?.A_weapon1?.value,
    null,
    { timeout: 90_000 },
  );
  const estado = await page.evaluate(() => {
    const data = JSON.parse(
      window.JSONCrush.uncrush(window.atob(location.hash.slice(1))),
    );
    const form = document.forms.calcForm;
    return {
      hash: location.hash,
      weapon: form.A_weapon1.value,
      weaponSaved: String(data[14] ?? 0),
      head: form.A_head1.value,
      headSaved: String(data[28] ?? 0),
      body: form.A_body.value,
      bodySaved: String(data[37] ?? 0),
      job: form.A_JOB.value,
      jobSaved: String(data[2] ?? 0),
    };
  });
  expect(estado.hash).toBe(HASH);
  expect(estado.job).toBe(estado.jobSaved);
  expect(estado.weapon).toBe(estado.weaponSaved);
  expect(estado.head).toBe(estado.headSaved);
  expect(estado.body).toBe(estado.bodySaved);
});

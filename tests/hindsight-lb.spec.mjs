import { test, expect } from "./helpers/test.mjs";
import { abrirBuild, leerDano } from "./helpers/sim.mjs";

const HASH =
  "WzEpMzIsNzBCKTEqNSpCQi4pMTIuNTkwLjBBMzcoMTE3RC44NzI4RUM5NTQ0RSoyNjUqMTE1QTgzKC41MDYxQTk4QzA3MDBBOTVDNDk1KDM3OCgqNzAxQTY0Kjg1MjBBNjQtLicpNSEhISEhISEhIScsNTQyLjApNTYyISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISonKTMwMjY2LDMxNDg2KTU1NjQzRkYsNTU2NDIoODEyLDU1NTE1XSEtLUQpMCgsNCksMCwqLDJEJy4sMUEoMEIsOTlDLDcqRC0nJ0UoNDEyRig4OTgBRkVEQ0JBLi0qKSgnIV8=";

const SUELO_REPLAY = 12290;

test("Stalker Lightning Bolt copiado contra Solid King Dramoh Inferno", async ({ page }) => {
  await abrirBuild(page, HASH);
  const dano = await leerDano(page);
  const estado = await page.evaluate(() => ({
    skill: document.forms.calcForm.A_ActiveSkill.value,
    enemigo: document.forms.calcForm.B_Enemy.value,
    dificultad: document.getElementById("XRO_InstanceDifficulty")?.value ?? null,
  }));

  expect(estado.skill).toBe("542");
  expect(estado.enemigo).toBe("562");
  expect(estado.dificultad).toBe("2");
  expect(dano.min).toBeLessThanOrEqual(SUELO_REPLAY);
  expect(dano.max).toBeGreaterThanOrEqual(SUELO_REPLAY);
  expect(dano.avg).toBeGreaterThan(dano.min);
  expect(dano.avg).toBeLessThan(dano.max);
});

const HASH_KRAKEN =
  "WzEoMzIsNzBBKDEqNSpBQS4oMTIuNTkwLjBCMzcpMTE3RS44NzI4RkQ5NTQ0RioyNjUqMTE1QjgzKS41MDYxKTQwOUQwNzAwQjk1RDQ5NSkzNzgpKjcwMUI2NCo4NTIwQjY0LS4nKDUhISEhISEhISEnLDU0Mi4wKDU3NyEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEqJygzMDI2NiwzMTQ4Nig1NTY0MylDKUMoNEMsNTU1MTVdIS0tRSgwKCwwLCksNCosMkUnLiwxQSw5OUIpMEM4OThELDcqRS0nJ0YpNDEyAUZFRENCQS4tKikoJyFf";

test("Kraken Baby del replay es Baby Kraken Inferno", async ({ page }) => {
  await abrirBuild(page, HASH_KRAKEN);
  const dano = await leerDano(page);
  const estado = await page.evaluate(() => ({
    skill: document.forms.calcForm.A_ActiveSkill.value,
    enemigo: document.forms.calcForm.B_Enemy.value,
    dificultad: document.getElementById("XRO_InstanceDifficulty")?.value ?? null,
  }));

  expect(estado.skill).toBe("542");
  expect(estado.enemigo).toBe("577");
  expect(estado.dificultad).toBe("2");
  expect(dano.min).toBeLessThanOrEqual(7130);
  expect(dano.max).toBeGreaterThanOrEqual(7130);
});

test("Upper Costume no existe y su slot de la URL queda reservado", async ({ page }) => {
  await abrirBuild(page, HASH);
  const antes = await leerDano(page);
  const estado = await page.evaluate(() => {
    const data = JSON.parse(JSON.stringify(window.SaveDataToArray()));
    const guardado = Number(data[978]) || 0;
    // Enlace antiguo con Hot Bunny y un costume medio.
    data[978] = 30268;
    data[992] = 30201;
    window.LoadDataFromArray(data);
    const huecos = [...document.querySelectorAll('[id^="XRO_Costume_"]')].map((s) => s.id);
    return {
      guardado,
      huecos,
      medio: document.getElementById("XRO_Costume_middle").value,
      vuelto: Number(window.SaveDataToArray()[978]) || 0,
    };
  });
  const despues = await leerDano(page);
  expect(estado.huecos).toEqual([
    "XRO_Costume_middle",
    "XRO_Costume_lower",
    "XRO_Costume_garment",
  ]);
  expect(estado.guardado).toBe(0);
  expect(estado.medio).toBe("30201");
  expect(estado.vuelto).toBe(0);
  expect(despues).toMatchObject({ min: antes.min, avg: antes.avg, max: antes.max });
});

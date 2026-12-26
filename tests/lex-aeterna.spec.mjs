import { test, expect } from "./helpers/test.mjs";
import { leerCodigoBetterSim } from "./helpers/sim.mjs";

const HASH =
  "#Wy0pMkU3KUcpRzNGLThFRTM4LC0xLTEyNjRIRDE0RDE0RDIwRTQyMEUuJzE4NzI4LDQ0MS1GSzQyNjksS0MqJzE1MDYtNDMzRikyMDcwRDU4OCxGMjRKNDQzKjdBQSwuSUkqKkkqKi0uJylJMSgoKCgoKCguKTEyRygpMzg4SCc1NTQsISctKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCghLTItMjRINkhGMzYsNC0pQzE3NiwnOTAhQzIyKUMxSkIzLEIzLDQ4SjU1NTA2LEJEOEo0ODk1XSEuLikpKCEhKTAsKjUsLTEsLicnJ0EsMjg1MkQwNzlCNTU2NEMzMEQpNEUyLEY3LEc5OSxILDFJMSlKOSpLQzIzKgFLSklIR0ZFRENCQS4tKikoJyFf";

test("Lex actualiza el daño y conserva la soft DEF", async ({ page }) => {
  await page.addInitScript({ content: leerCodigoBetterSim() });
  await page.goto(`https://www.xatiyaro.net/sim/${HASH}`, {
    waitUntil: "load",
    timeout: 90_000,
  });
  await page.waitForFunction(
    () =>
      typeof window.calc === "function" &&
      !!document.getElementById("XRO_Costume_middle") &&
      Number(window.Last_DMG_A?.[2]) > 0,
    null,
    { timeout: 90_000 },
  );

  await page.evaluate(() => window.IjyouSW(1));
  const conLex = await page.evaluate(() => ({
    hash: location.hash,
    lex: !!document.forms.calcForm.B_IJYOU6.checked,
    def: document.getElementById("B_23")?.textContent?.trim() ?? "",
    maximo: Number(window.Last_DMG_A[2]),
    pantalla: document.getElementById("XRO_ScreenMax")?.textContent ?? "",
    celda: document.getElementById("strID_2")?.textContent ?? "",
  }));
  expect(conLex.hash).toBe(HASH);
  expect(conLex.lex).toBe(true);
  expect(conLex.def).toBe("18");
  expect(conLex.pantalla).toContain("×");
  expect(conLex.celda.includes("hits")).toBe(false);

  await page.locator('input[name="B_IJYOU6"]').click();
  await page.waitForTimeout(80);
  const sinLex = await page.evaluate(() => ({
    lex: !!document.forms.calcForm.B_IJYOU6.checked,
    def: document.getElementById("B_23")?.textContent?.trim() ?? "",
    maximo: Number(window.Last_DMG_A[2]),
    pantalla: document.getElementById("XRO_ScreenMax")?.textContent ?? "",
    celda: document.getElementById("strID_2")?.textContent ?? "",
  }));
  expect(sinLex.lex).toBe(false);
  expect(sinLex.def).toBe("18");
  expect(sinLex.maximo * 2).toBe(conLex.maximo);
  expect(sinLex.pantalla).not.toBe(conLex.pantalla);
  expect(sinLex.celda.includes("hits")).toBe(false);
  expect(sinLex.pantalla.startsWith(String(Math.floor(sinLex.maximo / 8) * 8))).toBe(
    true,
  );

  await page.locator('select[name="B_IJYOU0"]').selectOption("5");
  await page.waitForTimeout(80);
  const conProvoke = await page.evaluate(() => ({
    def: document.getElementById("B_23")?.textContent?.trim() ?? "",
    maximo: Number(window.Last_DMG_A[2]),
    pantalla: document.getElementById("XRO_ScreenMax")?.textContent ?? "",
    celda: document.getElementById("strID_2")?.textContent ?? "",
  }));
  expect(conProvoke.def).toBe("18");
  expect(conProvoke.celda.includes("hits")).toBe(false);
  expect(
    conProvoke.pantalla.startsWith(String(Math.floor(conProvoke.maximo / 8) * 8)),
  ).toBe(true);
});

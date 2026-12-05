import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIRECTORIO_PROYECTO = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const RUTA_BETTERSIM = path.join(
  DIRECTORIO_PROYECTO,
  "xatiyaroBetterSim.user.js",
);
const URL_SIM_BASE = "https://www.xatiyaro.net/sim/";

export function leerCodigoBetterSim() {
  return fs.readFileSync(RUTA_BETTERSIM, "utf8");
}

export function normalizarUrlBuild(urlOHash) {
  const texto = String(urlOHash || "").trim();
  if (!texto) {
    throw new Error("Falta la URL o el hash de la build.");
  }
  if (texto.startsWith("http://") || texto.startsWith("https://")) {
    return texto;
  }
  const hash = texto.startsWith("#") ? texto : `#${texto}`;
  return `${URL_SIM_BASE}${hash}`;
}

function esErrorNavegacionInestable(error) {
  const mensaje = String(error?.message || error);
  return (
    mensaje.includes("ERR_ABORTED") ||
    mensaje.includes("ERR_NETWORK_CHANGED") ||
    mensaje.includes("ERR_CONNECTION") ||
    mensaje.includes("Navigation interrupted") ||
    mensaje.includes("net::ERR_")
  );
}

async function gotoConReintentos(page, url, opciones = {}, intentos = 3) {
  let ultimoError;
  for (let i = 1; i <= intentos; i++) {
    try {
      await page.goto(url, {
        waitUntil: "load",
        ...opciones,
      });
      return;
    } catch (error) {
      ultimoError = error;
      if (!esErrorNavegacionInestable(error) || i === intentos) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * i));
    }
  }
  throw ultimoError;
}

/**
 * Espera el sim vanilla (sin BetterSim).
 */
export async function esperarSimVanilla(page) {
  await page.waitForFunction(
    () =>
      typeof window.calc === "function" &&
      typeof window.LoadDataFromArray === "function" &&
      !!document.forms.calcForm &&
      !!window.Item?.j_Items?.items &&
      !!window.JSONCrush,
    null,
    { timeout: 90_000 },
  );
}

/**
 * Espera a que BetterSim esté montado (costumes).
 */
export async function esperarBetterSimListo(page) {
  await page.waitForFunction(
    () =>
      typeof window.calc === "function" &&
      !!document.forms.calcForm &&
      !!document.getElementById("XRO_Costume_middle") &&
      Array.isArray(window.Last_DMG_A) &&
      window.Last_DMG_A.length >= 3,
    null,
    { timeout: 90_000 },
  );
}

/** @deprecated usar abrirBuild (inyecta solo) */
export async function esperarSimListo(page) {
  await esperarBetterSimListo(page);
}

/**
 * Inyecta BetterSim en la página ya cargada (evita ERR_ABORTED del init script).
 */
export async function inyectarBetterSimEnPagina(page) {
  const yaEsta = await page.evaluate(
    () => !!document.getElementById("XRO_Costume_middle"),
  );
  if (yaEsta) {
    return;
  }
  await page.addScriptTag({ content: leerCodigoBetterSim() });
  await esperarBetterSimListo(page);
}

/**
 * Carga la build: sim base → BetterSim → LoadDataFromArray(hash).
 * Evita goto con hash enorme (falla a menudo en PowerShell/Windows con ERR_ABORTED).
 */
export async function abrirBuild(page, urlOHash) {
  const url = normalizarUrlBuild(urlOHash);
  const hash = new URL(url).hash;

  await gotoConReintentos(page, URL_SIM_BASE);
  await esperarSimVanilla(page);
  await inyectarBetterSimEnPagina(page);

  if (hash) {
    await page.evaluate((encodedHash) => {
      const encoded = encodedHash.startsWith("#")
        ? encodedHash.slice(1)
        : encodedHash;
      window.location.hash = encodedHash.startsWith("#")
        ? encodedHash
        : `#${encoded}`;
      const data = JSON.parse(
        window.JSONCrush.uncrush(window.atob(encoded)),
      );
      if (!Array.isArray(data)) {
        throw new Error("El hash de la build no decodifica a un array.");
      }
      window.LoadDataFromArray(data);
      window.calc();
    }, hash);
  }

  await new Promise((resolve) => setTimeout(resolve, 300));
  await page.evaluate(() => {
    window.calc();
  });
}

/**
 * InnStr lleva el daño real del servidor (min/avg/max). La fila
 * "Maximum Damage (screen)" lleva lo que enseña el cliente ("4864 (608 × 8)").
 * Last_DMG_A a veces difiere por ajustes posteriores (HIT, etc.).
 */
export async function leerDano(page) {
  return page.evaluate(() => {
    window.calc();
    const parsear = (texto) => {
      const match = String(texto ?? "").match(/^(-?\d+)/);
      return match ? Number(match[1]) : NaN;
    };
    const inn = window.InnStr;
    const last = window.Last_DMG_A;
    return {
      min: parsear(inn?.[0]),
      avg: parsear(inn?.[1]),
      max: parsear(inn?.[2]),
      lastDmgA: {
        min: Number(last?.[0]),
        avg: Number(last?.[1]),
        max: Number(last?.[2]),
      },
      innStr: Array.isArray(inn) ? [...inn] : inn,
      wDmg: Array.isArray(window.w_DMG) ? [...window.w_DMG] : null,
      costumeMiddle:
        document.getElementById("XRO_Costume_middle")?.value ?? null,
      pantallaMax:
        document.getElementById("XRO_ScreenMaxRow")?.style.display === "none"
          ? null
          : document.getElementById("XRO_ScreenMax")?.textContent ?? null,
    };
  });
}

/**
 * Quita Hydro/Aero/Pyro Wavelength Visor (Middle Costume).
 */
export async function quitarCostumeMedio(page) {
  await page.evaluate(() => {
    const select = document.getElementById("XRO_Costume_middle");
    if (!select) {
      throw new Error("No existe XRO_Costume_middle.");
    }
    select.value = "0";
    select.dispatchEvent(new Event("change", { bubbles: true }));
    window.calc();
  });
  await new Promise((resolve) => setTimeout(resolve, 150));
  await page.evaluate(() => {
    window.calc();
  });
}

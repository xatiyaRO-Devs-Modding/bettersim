import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { test as base, expect } from "@playwright/test";

// Cada prueba abre su propia página, pero el simulador se descarga del servidor
// una sola vez por ejecución: el resto sale de una copia en test-results, que
// Playwright borra al empezar. Los workers la comparten: el primero que pide un
// archivo lo descarga y los demás esperan su copia.
const SERVIDOR = /^https?:\/\/(www\.)?xatiyaro\.net\//;

const ESPERA_MAXIMA_MS = 30_000;

// El cuerpo se guarda ya descomprimido: estas cabeceras dejarían de cuadrar.
const CABECERAS_DE_TRANSPORTE = [
  "content-encoding",
  "content-length",
  "transfer-encoding",
];

function leerCopia(ruta) {
  try {
    const { status, headers } = JSON.parse(
      fs.readFileSync(`${ruta}.json`, "utf8"),
    );
    return { status, headers, body: fs.readFileSync(ruta) };
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

/** Escribe con nombre temporal para que otro worker no lea un archivo a medias. */
function escribir(ruta, contenido) {
  const temporal = `${ruta}.${process.pid}.tmp`;
  fs.writeFileSync(temporal, contenido);
  try {
    fs.renameSync(temporal, ruta);
  } catch (error) {
    // En Windows falla si otro worker ya la tiene abierta: vale la suya.
    fs.rmSync(temporal, { force: true });
    if (!fs.existsSync(ruta)) {
      throw error;
    }
  }
}

/** Crea el archivo de cerrojo; falso si otro ya lo tiene. */
function tomarCerrojo(cerrojo) {
  try {
    fs.writeFileSync(cerrojo, "", { flag: "wx" });
    return true;
  } catch (error) {
    // En Windows, un cerrojo que se está borrando da EPERM.
    if (error.code === "EEXIST" || error.code === "EPERM") {
      return false;
    }
    throw error;
  }
}

async function descargar(route, ruta, carpeta) {
  const url = route.request().url();
  const respuesta = await route.fetch();
  const body = await respuesta.body();
  const status = respuesta.status();
  const headers = respuesta.headers();
  for (const cabecera of CABECERAS_DE_TRANSPORTE) {
    delete headers[cabecera];
  }
  // Un fallo pasajero del servidor no se guarda.
  if (status < 500 && status !== 429) {
    escribir(ruta, body);
    escribir(`${ruta}.json`, JSON.stringify({ url, status, headers }));
    fs.appendFileSync(path.join(carpeta, "descargas.log"), `${status} ${url}\n`);
  }
  return { status, headers, body };
}

/** La copia guardada o, si nadie la está pidiendo ya, una descarga nueva. */
async function obtener(route, carpeta) {
  const url = route.request().url();
  const ruta = path.join(carpeta, createHash("sha1").update(url).digest("hex"));
  const cerrojo = `${ruta}.lock`;
  const limite = Date.now() + ESPERA_MAXIMA_MS;
  fs.mkdirSync(carpeta, { recursive: true });

  for (;;) {
    const copia = leerCopia(ruta);
    if (copia) {
      return copia;
    }
    if (tomarCerrojo(cerrojo)) {
      try {
        // Pudo guardarse entre la lectura y el cerrojo.
        return leerCopia(ruta) ?? (await descargar(route, ruta, carpeta));
      } finally {
        fs.rmSync(cerrojo, { force: true });
      }
    }
    // Un worker que muere a medias deja el cerrojo puesto.
    if (Date.now() > limite) {
      return descargar(route, ruta, carpeta);
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

async function servir(route, carpeta) {
  if (route.request().method() !== "GET") {
    await route.continue();
    return;
  }

  let respuesta;
  try {
    respuesta = await obtener(route, carpeta);
  } catch {
    // Como un fallo de red normal, para que la navegación se reintente.
    await route.abort("connectionfailed");
    return;
  }
  await route.fulfill(respuesta);
}

export const test = base.extend({
  context: async ({ context }, use, testInfo) => {
    const carpeta = path.join(testInfo.project.outputDir, ".cache-sim");
    await context.route(SERVIDOR, (route) => servir(route, carpeta));
    await use(context);
    await context.unrouteAll({ behavior: "ignoreErrors" });
  },
});

export { expect };

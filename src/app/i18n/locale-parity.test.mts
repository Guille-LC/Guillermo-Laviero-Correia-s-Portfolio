/**
 * Test de paridad de traducciones: todos los idiomas deben tener exactamente los mismos
 * archivos (namespaces) y las mismas claves hoja que el idioma de referencia (es).
 *
 * Correr con: npm test
 */
import { strict as assert } from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const LOCALES_DIR = join(import.meta.dirname, "locales");
const REFERENCE = "es";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Devuelve las rutas de todas las claves hoja ("a.b.c"). Los arrays cuentan como hoja. */
function leafKeys(value: Json, prefix = ""): string[] {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    leafKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

/** Variables de interpolación ({{name}}) por clave, para que no se pierdan al traducir. */
function interpolations(value: Json, prefix = ""): Record<string, string[]> {
  if (typeof value === "string") {
    const vars = [...value.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]).sort();
    return { [prefix]: vars };
  }
  if (value === null || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.assign(
    {},
    ...Object.entries(value).map(([key, child]) =>
      interpolations(child, prefix ? `${prefix}.${key}` : key),
    ),
  );
}

const readJson = (lng: string, file: string): Json =>
  JSON.parse(readFileSync(join(LOCALES_DIR, lng, file), "utf8"));

const languages = readdirSync(LOCALES_DIR);
const referenceFiles = readdirSync(join(LOCALES_DIR, REFERENCE)).sort();

describe("paridad de traducciones", () => {
  for (const lng of languages.filter((l) => l !== REFERENCE)) {
    it(`${lng} tiene los mismos archivos que ${REFERENCE}`, () => {
      assert.deepEqual(readdirSync(join(LOCALES_DIR, lng)).sort(), referenceFiles);
    });

    for (const file of referenceFiles) {
      it(`${lng}/${file} tiene las mismas claves que ${REFERENCE}/${file}`, () => {
        const expected = leafKeys(readJson(REFERENCE, file)).sort();
        const actual = leafKeys(readJson(lng, file)).sort();
        assert.deepEqual(actual, expected);
      });

      it(`${lng}/${file} conserva las variables de interpolación`, () => {
        assert.deepEqual(interpolations(readJson(lng, file)), interpolations(readJson(REFERENCE, file)));
      });
    }
  }
});

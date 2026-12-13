import { notFound } from "next/navigation";
import { lng as rootLng } from "next/root-params";
import { createInstance, type i18n as I18n } from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next/initReactI18next";
import { getOptions, isAvailableLanguage, type AvailableLanguages } from "./settings";
import type { TranslationFilesType } from "./types/translation.types";

/**
 * Idioma de la ruta actual (/es, /en, /pt) para Server Components.
 * Usa `next/root-params` en vez del prop `params`: con Cache Components, leer `params`
 * en el layout raíz impide prerenderizar la página.
 */
export async function getLanguage(): Promise<AvailableLanguages> {
  const lng = await rootLng();
  if (!isAvailableLanguage(lng)) notFound();
  return lng;
}

/**
 * Traducciones para Server Components.
 * Crea una instancia nueva por llamada, para que no se mezclen idiomas entre requests.
 */
async function initI18next(lng: AvailableLanguages, ns: TranslationFilesType | TranslationFilesType[]) {
  const instance: I18n = createInstance();
  await instance
    .use(initReactI18next)
    .use(
      resourcesToBackend(
        (language: string, namespace: string) => import(`./locales/${language}/${namespace}.json`),
      ),
    )
    // initAsync: false evita el setTimeout interno de i18next, que el prerender de
    // Cache Components interpreta como trabajo sin cachear.
    .init({ ...getOptions(lng, ns), initAsync: false });
  return instance;
}

type GetTranslationOptions = {
  keyPrefix?: string;
};

/**
 * Equivalente server del hook `useTranslation` del proyecto de referencia.
 * Se llama `getTranslation` porque es async: el linter de React no permite hooks async.
 *
 * @example
 * const { t } = await getTranslation(lng, TranslationFilesType.home);
 * t("hero.description");
 */
export async function getTranslation(
  lng: AvailableLanguages,
  ns: TranslationFilesType | TranslationFilesType[],
  options: GetTranslationOptions = {},
) {
  const instance = await initI18next(lng, ns);
  return {
    t: instance.getFixedT(lng, Array.isArray(ns) ? ns[0] : ns, options.keyPrefix),
    i18n: instance,
  };
}

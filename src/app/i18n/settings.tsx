import type { InitOptions } from "i18next";
import { TranslationFilesType } from "./types/translation.types";

export enum AvailableLanguages {
  es = "es",
  en = "en",
  pt = "pt",
}

export const fallbackLng = AvailableLanguages.es;
export const languages = Object.values(AvailableLanguages);
export const defaultNS = TranslationFilesType.common;
export const cookieName = "i18next";

/** Locale de Open Graph para cada idioma */
export const ogLocales: Record<AvailableLanguages, string> = {
  es: "es_ES",
  en: "en_US",
  pt: "pt_BR",
};

/** Nombre de cada idioma escrito en ese mismo idioma (para el selector) */
export const languageNames: Record<AvailableLanguages, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
};

export function isAvailableLanguage(value: unknown): value is AvailableLanguages {
  return typeof value === "string" && (languages as string[]).includes(value);
}

export function getOptions(
  lng: string = fallbackLng,
  ns: string | string[] = defaultNS,
): InitOptions {
  return {
    supportedLngs: languages,
    fallbackLng,
    lng,
    fallbackNS: defaultNS,
    defaultNS,
    ns,
    interpolation: { escapeValue: false }, // React ya escapa el texto
  };
}

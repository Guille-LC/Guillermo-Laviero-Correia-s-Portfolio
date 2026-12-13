import type { InitOptions } from "i18next";
import { TranslationFilesType } from "./types/translation.types";

// El orden importa: es el orden del selector y el primero es el que elige
// accept-language cuando el navegador no pide ninguno de estos idiomas.
export enum AvailableLanguages {
  en = "en",
  es = "es",
  pt = "pt",
}

export const fallbackLng = AvailableLanguages.en;
export const languages = Object.values(AvailableLanguages);
export const defaultNS = TranslationFilesType.common;
export const cookieName = "i18next";

/** Locale de Open Graph para cada idioma */
export const ogLocales: Record<AvailableLanguages, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_BR",
};

/** Nombre de cada idioma escrito en ese mismo idioma (para el selector) */
export const languageNames: Record<AvailableLanguages, string> = {
  en: "English",
  es: "Español",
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

"use client";

import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";
import { useEffect } from "react";
import { useCookies } from "react-cookie";
import { initReactI18next, useTranslation, type UseTranslationOptions } from "react-i18next";
import { cookieName, getOptions, languages, type AvailableLanguages } from "./settings";
import type { TranslationFilesType } from "./types/translation.types";

const runsOnServerSide = typeof window === "undefined";

// Una sola instancia global en el cliente.
i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(
    resourcesToBackend(
      (language: string, namespace: string) => import(`./locales/${language}/${namespace}.json`),
    ),
  )
  .init({
    ...getOptions(),
    lng: undefined, // lo decide el detector
    detection: {
      order: ["path", "htmlTag", "cookie", "navigator"],
      // La cookie la maneja useTranslationClient con react-cookie, no el detector.
      caches: [],
    },
    preload: runsOnServerSide ? languages : [],
  });

type Options = Omit<UseTranslationOptions<string>, "lng">;

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 año

// Último idioma escrito en la cookie desde este cliente (protección anti-bucle).
let lastCookieWrite: string | undefined;

/**
 * Traducciones para Client Components.
 * Además sincroniza el idioma global de i18next y lo guarda en la cookie.
 *
 * @example
 * const { t } = useTranslationClient(lng, TranslationFilesType.common);
 * const { t } = useTranslationClient(lng, TranslationFilesType.home, { keyPrefix: "hero" });
 */
export function useTranslationClient(
  lng: AvailableLanguages,
  ns: TranslationFilesType,
  options: Options = {},
) {
  const [cookies, setCookie] = useCookies([cookieName]);
  // `lng` fija el idioma de `t` sin cambiar el idioma global durante el render.
  const translation = useTranslation(ns, { ...options, lng });
  const { i18n } = translation;

  useEffect(() => {
    if (i18n.resolvedLanguage !== lng) void i18n.changeLanguage(lng);
  }, [i18n, lng]);

  useEffect(() => {
    // Protección anti-bucle: si dos instancias con idiomas distintos escribieran la cookie,
    // cada escritura re-renderiza a la otra y se pisan para siempre. Por eso solo escribe
    // la instancia cuyo idioma coincide con el de la página (<html lang>) y nunca repite
    // una escritura ya hecha.
    if (document.documentElement.lang !== lng) return;
    if (cookies[cookieName] === lng || lastCookieWrite === lng) return;
    lastCookieWrite = lng;
    setCookie(cookieName, lng, { path: "/", sameSite: "lax", maxAge: COOKIE_MAX_AGE });
  }, [cookies, lng, setCookie]);

  return translation;
}

/**
 * Solo lectura: no cambia el idioma ni toca la cookie.
 * Para componentes chicos que se renderizan muchas veces.
 */
export function useTranslationPassive(
  lng: AvailableLanguages,
  ns: TranslationFilesType,
  options: Options = {},
) {
  return useTranslation(ns, { ...options, lng });
}

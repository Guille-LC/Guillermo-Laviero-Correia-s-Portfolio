"use client";

import Link from "next/link";
import { useTranslationClient } from "@/app/i18n/client";
import { languageNames, languages, type AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

export function LanguageSwitcher({ lng }: { lng: AvailableLanguages }) {
  // useTranslationClient guarda el idioma de la página en la cookie: el proxy lo usa
  // para redirigir "/" al idioma que el usuario eligió la última vez.
  const { t } = useTranslationClient(lng, TranslationFilesType.common);

  return (
    <ul
      aria-label={t("language.label")}
      className="flex items-center rounded-full border border-border bg-surface p-0.5 font-mono text-xs"
    >
      {languages.map((language) => {
        const isCurrent = language === lng;
        return (
          <li key={language}>
            <Link
              href={`/${language}`}
              // Cambiar de idioma no debe mover la página: sin esto, Next hace scroll
              // automático tras la navegación y la deja anclada en "Sobre mí".
              scroll={false}
              hrefLang={language}
              lang={language}
              aria-current={isCurrent ? "page" : undefined}
              aria-label={t("language.switchTo", { language: languageNames[language] })}
              className={`block rounded-full px-2.5 py-1 uppercase transition-colors ${
                isCurrent
                  ? "bg-accent text-background"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {language}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

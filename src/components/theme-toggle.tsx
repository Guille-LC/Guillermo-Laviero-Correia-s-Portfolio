"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { applyStoredTheme, DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { useTranslationPassive } from "@/app/i18n/client";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

export function ThemeToggle({ lng }: { lng: AvailableLanguages }) {
  // Solo lectura: la cookie de idioma ya la maneja LanguageSwitcher.
  const { t } = useTranslationPassive(lng, TranslationFilesType.common);

  // En desarrollo, Strict Mode resetea los atributos de <html> al remontar; los reaplicamos.
  // En producción no cambia nada (el script en línea ya los puso).
  useLayoutEffect(() => {
    applyStoredTheme();
  }, []);

  function toggle() {
    const root = document.documentElement;
    const current = (root.getAttribute("data-theme") as Theme | null) ?? DEFAULT_THEME;
    const next: Theme = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    root.setAttribute("data-theme-chosen", "");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Sin persistencia: el cambio vale solo para esta visita.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("theme.toggle")}
      title={t("theme.title")}
      className="relative inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent"
    >
      {/* Anillo pulsante para invitar al click; se oculta cuando el usuario ya eligió tema */}
      <span
        aria-hidden="true"
        className="theme-hint pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent motion-safe:animate-ping"
      />
      <Moon className="size-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-5 dark:block" aria-hidden="true" />
    </button>
  );
}

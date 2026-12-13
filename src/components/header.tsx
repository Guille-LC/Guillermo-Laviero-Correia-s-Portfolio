import Link from "next/link";
import { siteConfig } from "@/config/site";
import { sections } from "@/config/sections";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

// El menú sigue el mismo orden que las secciones de la landing
const navItems = sections.map((section) => section.id);

export async function Header({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.common);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav
        aria-label={t("nav.label")}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"
      >
        <Link href={`/${lng}`} className="whitespace-nowrap font-mono text-lg font-semibold tracking-tight">
          {siteConfig.shortName}
          <span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Con 5 secciones el menú recién entra completo desde lg (1024px) */}
          <ul className="hidden gap-5 whitespace-nowrap text-[0.9375rem] text-muted lg:flex xl:gap-7 xl:text-base">
            {navItems.map((item) => (
              <li key={item}>
                <a href={`/${lng}#${item}`} className="transition-colors hover:text-foreground">
                  {t(`nav.${item}`)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher lng={lng} />
          <ThemeToggle lng={lng} />
        </div>
      </nav>
    </header>
  );
}

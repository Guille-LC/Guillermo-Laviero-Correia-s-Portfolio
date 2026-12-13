import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const navItems = ["about", "skills", "projects", "contact"] as const;

export async function Header({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.common);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav
        aria-label={t("nav.label")}
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <Link href={`/${lng}`} className="font-mono text-sm font-semibold tracking-tight">
          {siteConfig.shortName}
          <span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden gap-6 text-sm text-muted md:flex">
            {navItems.map((item) => (
              <li key={item}>
                <a href={`#${item}`} className="transition-colors hover:text-foreground">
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

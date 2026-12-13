import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const outlineButton =
  "inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-medium transition-colors hover:border-accent hover:text-accent";

export async function ContactContent({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.home, { keyPrefix: "contact" });

  return (
    <>
      <p className="mb-8 max-w-3xl text-2xl leading-relaxed text-muted">{t("description")}</p>
      <div className="flex flex-wrap gap-4">
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-medium text-background transition-opacity hover:opacity-90"
        >
          <Mail className="size-5" aria-hidden="true" />
          {t("email")}
        </a>
        <a
          href={siteConfig.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineButton}
        >
          <LinkedinIcon className="size-5" />
          LinkedIn
        </a>
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineButton}
        >
          <GithubIcon className="size-5" />
          GitHub
        </a>
      </div>
    </>
  );
}

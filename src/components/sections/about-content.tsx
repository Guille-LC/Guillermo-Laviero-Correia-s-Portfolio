import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

export async function AboutContent({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.home, { keyPrefix: "about" });

  return (
    // TODO: contá tu historia, experiencia y qué tipo de proyectos buscás (home.json)
    <div className="max-w-4xl space-y-5 text-2xl leading-relaxed text-muted">
      <p>{t("p1")}</p>
      <p>{t("p2")}</p>
    </div>
  );
}

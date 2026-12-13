import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getTranslation } from "@/app/i18n";
import { fallbackLng } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

// El manifest es uno solo: se arma con el idioma por defecto.
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { t } = await getTranslation(fallbackLng, TranslationFilesType.seo);

  return {
    name: t("title", { name: siteConfig.name }),
    short_name: siteConfig.shortName,
    description: t("description", { name: siteConfig.name }),
    start_url: `/${fallbackLng}`,
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#fafafa",
    lang: fallbackLng,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

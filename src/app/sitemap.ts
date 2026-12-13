import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { fallbackLng, languages } from "@/app/i18n/settings";

// Una entrada por idioma, cada una con sus alternativas (hreflang) para Google.
export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      ...Object.fromEntries(languages.map((l) => [l, `${siteConfig.url}/${l}`])),
      "x-default": `${siteConfig.url}/${fallbackLng}`,
    },
  };

  return languages.map((lng) => ({
    url: `${siteConfig.url}/${lng}`,
    lastModified: siteConfig.lastUpdated,
    changeFrequency: "monthly",
    priority: 1,
    alternates,
  }));
}

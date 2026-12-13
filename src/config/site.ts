/**
 * Datos del sitio que no dependen del idioma.
 * Los textos traducibles (rol, descripción, keywords) viven en src/app/i18n/locales/.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:5000";

export const siteConfig = {
  name: "Guillermo Laviero Correia",
  shortName: "Guillermo LC",
  url: rawUrl.replace(/\/$/, ""),
  // TODO: completá con tu ubicación real (ayuda al SEO local)
  location: "Remoto",
  // Fecha de la última actualización de contenido, usada en el sitemap.
  lastUpdated: "2026-12-13",
  links: {
    github: "https://github.com/Guille-LC",
    linkedin: "https://www.linkedin.com/in/guillermo-laviero-correia-03a017175/",
    // TODO: reemplazá con tu email real
    email: "tu-email@ejemplo.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Fuente única de verdad para los datos del sitio.
 * Todo lo que afecta SEO (metadata, sitemap, robots, OG image, JSON-LD) se lee de aquí.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "Guillermo Laviero Correia",
  shortName: "Guillermo LC",
  role: "Desarrollador Full Stack",
  description:
    "Portafolio de Guillermo Laviero Correia, desarrollador Full Stack especializado en TypeScript, React, Next.js y Node.js. Proyectos, experiencia y contacto.",
  url: rawUrl.replace(/\/$/, ""),
  locale: "es_ES",
  language: "es",
  // TODO: completa con tu ubicación real (ayuda al SEO local)
  location: "Remoto",
  // Fecha de la última actualización de contenido, usada en el sitemap.
  lastUpdated: "2026-12-13",
  keywords: [
    "desarrollador full stack",
    "full stack developer",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "portafolio",
    "Guillermo Laviero Correia",
  ],
  links: {
    github: "https://github.com/Guille-LC",
    // TODO: reemplaza con tus enlaces reales
    linkedin: "https://www.linkedin.com/in/tu-usuario",
    email: "tu-email@ejemplo.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;

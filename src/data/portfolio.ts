/**
 * Datos de proyectos y habilidades que no dependen del idioma.
 * Títulos y descripciones se traducen en src/app/i18n/locales/<idioma>/home.json:
 *   - projects.items.<id>.title / .description
 *   - soft-skills.items.<id>.title / .description
 *   - skills.groups.<id>
 *   - skills.items.<item> (solo para conceptos; las marcas como "React" no se traducen)
 */

export type Project = {
  id: "fullstack" | "api" | "portfolio";
  tags: string[];
  repo?: string;
  demo?: string;
};

export type SoftSkill = {
  id:
    | "communication"
    | "timeManagement"
    | "teamwork"
    | "adaptability"
    | "empathy"
    | "mentoring"
    | "responsibility";
  /** URLs de certificados (PDF o página del emisor). Si hay, se muestra un link por cada uno. */
  certificates?: string[];
};

export type SkillGroup = {
  id: "frontend" | "backend" | "database" | "tools" | "seo" | "ai";
  items: string[];
};

// TODO: reemplazá estos proyectos de ejemplo con los tuyos (y sus textos en home.json).
export const projects: Project[] = [
  {
    id: "fullstack",
    tags: ["Next.js", "TypeScript", "Firebase"],
    repo: "https://github.com/Guille-LC",
  },
  {
    id: "api",
    tags: ["Node.js", "Express", "Docker"],
    repo: "https://github.com/Guille-LC",
  },
  {
    id: "portfolio",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    repo: "https://github.com/Guille-LC/Guillermo-Laviero-Correia-s-Portfolio",
  },
];

// Textos en home.json → soft-skills.items.<id>.title / .description
export const softSkills: SoftSkill[] = [
  {
    id: "communication",
    // TODO: agregar los certificados de comunicación y oratoria (p. ej. "/certificados/oratoria.pdf" en public/)
    certificates: [],
  },
  { id: "timeManagement" },
  { id: "teamwork" },
  { id: "adaptability" },
  { id: "empathy" },
  { id: "mentoring" },
  { id: "responsibility" },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Sass", "HTML", "CSS"],
  },
  {
    id: "backend",
    items: ["Node.js", "Express", "Java", "restApis", "auth"],
  },
  {
    id: "database",
    items: ["PostgreSQL", "MongoDB", "Firebase", "NoSQL"],
  },
  {
    id: "tools",
    items: ["Git", "Docker", "Postman", "Vercel"],
  },
  {
    id: "seo",
    items: [
      "onPageSeo",
      "offPageSeo",
      "Google Search Console",
      "Google Analytics",
      "Google Tag Manager",
      "Google Ads",
      "Moz",
      "Screaming Frog",
    ],
  },
  {
    id: "ai",
    items: ["Claude", "GitHub Copilot"],
  },
];

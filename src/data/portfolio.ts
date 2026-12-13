/**
 * Datos de proyectos y habilidades que no dependen del idioma.
 * Títulos y descripciones se traducen en src/app/i18n/locales/<idioma>/home.json:
 *   - projects.items.<id>.title / .description
 *   - skills.groups.<id>
 *   - skills.items.<item> (solo para conceptos; las marcas como "React" no se traducen)
 */

export type Project = {
  id: "fullstack" | "api" | "portfolio";
  tags: string[];
  repo?: string;
  demo?: string;
};

export type SkillGroup = {
  id: "frontend" | "backend" | "database" | "tools";
  items: string[];
};

// TODO: reemplazá estos proyectos de ejemplo con los tuyos (y sus textos en home.json).
export const projects: Project[] = [
  {
    id: "fullstack",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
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

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "backend",
    items: ["Node.js", "Express", "restApis", "auth"],
  },
  {
    id: "database",
    items: ["PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    id: "tools",
    items: ["Git", "Docker", "Vercel", "seo"],
  },
];

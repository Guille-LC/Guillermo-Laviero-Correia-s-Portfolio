export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
};

export type SkillGroup = {
  title: string;
  icon: "frontend" | "backend" | "database" | "tools";
  items: string[];
};

// TODO: reemplaza estos proyectos de ejemplo con los tuyos.
export const projects: Project[] = [
  {
    title: "Proyecto Full Stack",
    description:
      "Aplicación web con autenticación, panel de administración y API REST. Describe aquí el problema que resuelve y el impacto.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    repo: "https://github.com/Guille-LC",
  },
  {
    title: "API REST",
    description:
      "Servicio backend con validación, tests y documentación OpenAPI. Menciona métricas concretas si las tienes.",
    tags: ["Node.js", "Express", "Docker"],
    repo: "https://github.com/Guille-LC",
  },
  {
    title: "Este portafolio",
    description:
      "Sitio optimizado para SEO: metadata, Open Graph dinámico, sitemap, robots y datos estructurados JSON-LD.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    repo: "https://github.com/Guille-LC/Guillermo-Laviero-Correia-s-Portfolio",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    icon: "backend",
    items: ["Node.js", "Express", "REST APIs", "Autenticación"],
  },
  {
    title: "Bases de datos",
    icon: "database",
    items: ["PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    title: "Herramientas",
    icon: "tools",
    items: ["Git", "Docker", "Vercel", "SEO técnico"],
  },
];

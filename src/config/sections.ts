import type { AvailableLanguages } from "@/app/i18n/settings";

/**
 * Secciones de la landing. Cada una tiene además su página individual en /<idioma>/<id>.
 * El título se traduce en home.json → <id>.title
 */
export const sections = [
  { id: "about", eyebrow: "01" },
  { id: "soft-skills", eyebrow: "02" },
  { id: "skills", eyebrow: "03" },
  { id: "projects", eyebrow: "04" },
  { id: "contact", eyebrow: "05" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id)!;
}

export function sectionPath(lng: AvailableLanguages, id: SectionId) {
  return `/${lng}/${id}`;
}

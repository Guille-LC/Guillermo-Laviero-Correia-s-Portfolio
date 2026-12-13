import { getLanguage } from "@/app/i18n";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { SkillsContent } from "@/components/sections/skills-content";

// TODO: página individual de la sección; por ahora muestra el mismo contenido que la landing.
export function generateMetadata() {
  return sectionMetadata("skills");
}

export default async function Page() {
  const lng = await getLanguage();
  return (
    <SectionPage id="skills">
      <SkillsContent lng={lng} />
    </SectionPage>
  );
}

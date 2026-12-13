import { getLanguage } from "@/app/i18n";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { SoftSkillsContent } from "@/components/sections/soft-skills-content";

// TODO: página individual de la sección; por ahora muestra el mismo contenido que la landing.
export function generateMetadata() {
  return sectionMetadata("soft-skills");
}

export default async function Page() {
  const lng = await getLanguage();
  return (
    <SectionPage id="soft-skills">
      <SoftSkillsContent lng={lng} />
    </SectionPage>
  );
}

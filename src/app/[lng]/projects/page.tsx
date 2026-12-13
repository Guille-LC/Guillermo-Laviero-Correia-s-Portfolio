import { getLanguage } from "@/app/i18n";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { ProjectsContent } from "@/components/sections/projects-content";

// TODO: página individual de la sección; por ahora muestra el mismo contenido que la landing.
export function generateMetadata() {
  return sectionMetadata("projects");
}

export default async function Page() {
  const lng = await getLanguage();
  return (
    <SectionPage id="projects">
      <ProjectsContent lng={lng} />
    </SectionPage>
  );
}

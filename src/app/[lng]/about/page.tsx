import { getLanguage } from "@/app/i18n";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { AboutContent } from "@/components/sections/about-content";

// TODO: página individual de la sección; por ahora muestra el mismo contenido que la landing.
export function generateMetadata() {
  return sectionMetadata("about");
}

export default async function Page() {
  const lng = await getLanguage();
  return (
    <SectionPage id="about">
      <AboutContent lng={lng} />
    </SectionPage>
  );
}

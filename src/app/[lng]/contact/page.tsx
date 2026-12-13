import { getLanguage } from "@/app/i18n";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { ContactContent } from "@/components/sections/contact-content";

// TODO: página individual de la sección; por ahora muestra el mismo contenido que la landing.
export function generateMetadata() {
  return sectionMetadata("contact");
}

export default async function Page() {
  const lng = await getLanguage();
  return (
    <SectionPage id="contact">
      <ContactContent lng={lng} />
    </SectionPage>
  );
}

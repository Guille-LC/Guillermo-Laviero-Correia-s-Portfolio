import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { sections, sectionPath, type SectionId } from "@/config/sections";
import { Section } from "@/components/section";
import { AboutContent } from "@/components/sections/about-content";
import { SoftSkillsContent } from "@/components/sections/soft-skills-content";
import { SkillsContent } from "@/components/sections/skills-content";
import { ProjectsContent } from "@/components/sections/projects-content";
import { ContactContent } from "@/components/sections/contact-content";
import { getLanguage, getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const sectionContent: Record<SectionId, (props: { lng: AvailableLanguages }) => Promise<ReactNode>> = {
  about: AboutContent,
  "soft-skills": SoftSkillsContent,
  skills: SkillsContent,
  projects: ProjectsContent,
  contact: ContactContent,
};

export default async function Home() {
  const lng = await getLanguage();

  const [{ t }, { t: tCommon }] = await Promise.all([
    getTranslation(lng, TranslationFilesType.home),
    getTranslation(lng, TranslationFilesType.common),
  ]);

  return (
    <>
      {/* Hero: el único <h1> de la página (importante para SEO) */}
      <section className="relative isolate overflow-hidden">
        {/* Fondo decorativo según el tema: --hero-bg se define en globals.css
            (public/hero-bg-light.svg y public/hero-bg.svg) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-(image:--hero-bg) bg-cover bg-center"
        />
        {/* Degradado para asegurar contraste del texto y fundir con el resto de la página */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-background/20 via-background/40 to-background"
        />
        <div className="mx-auto flex min-h-[calc(85svh-4rem)] max-w-6xl flex-col justify-center gap-7 px-6 py-24">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{siteConfig.name}</h1>
          <p className="text-3xl text-muted sm:text-4xl">{tCommon("role")}</p>
          <p className="max-w-3xl text-2xl leading-relaxed text-muted sm:text-[1.75rem]">{t("hero.description")}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-base font-medium text-background transition-opacity hover:opacity-90"
            >
              {t("hero.ctaProjects")}
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border bg-background/40 px-6 py-3 text-base font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              {t("hero.ctaContact")}
            </a>
          </div>
        </div>
      </section>

      {sections.map(({ id, eyebrow }) => {
        const Content = sectionContent[id];
        const title = t(`${id}.title`);
        return (
          <Section
            key={id}
            id={id}
            eyebrow={eyebrow}
            title={title}
            more={{
              href: sectionPath(lng, id),
              label: tCommon("seeMore"),
              ariaLabel: tCommon("seeMoreLabel", { section: title }),
            }}
          >
            <Content lng={lng} />
          </Section>
        );
      })}
    </>
  );
}

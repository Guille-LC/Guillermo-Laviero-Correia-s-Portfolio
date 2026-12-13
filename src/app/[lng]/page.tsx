import { ArrowUpRight, Database, Mail, Monitor, Server, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects, skillGroups, type SkillGroup } from "@/data/portfolio";
import { Section } from "@/components/section";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { TechIcon } from "@/components/tech-icon";
import { getLanguage, getTranslation } from "@/app/i18n";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const skillIcons: Record<SkillGroup["id"], typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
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
      <section className="relative isolate overflow-hidden border-b border-border/60">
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
        <div className="mx-auto flex min-h-[calc(85svh-4rem)] max-w-5xl flex-col justify-center gap-6 px-6 py-24">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{siteConfig.name}</h1>
          <p className="text-2xl text-muted sm:text-3xl">{tCommon("role")}</p>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{t("hero.description")}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {t("hero.ctaProjects")}
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border bg-background/40 px-5 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              {t("hero.ctaContact")}
            </a>
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="01" title={t("about.title")}>
        {/* TODO: contá tu historia, experiencia y qué tipo de proyectos buscás (home.json) */}
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
        </div>
      </Section>

      <Section id="skills" eyebrow="02" title={t("skills.title")}>
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.id];
            return (
              <div key={group.id} className="rounded-lg border border-border bg-surface p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  {t(`skills.groups.${group.id}`)}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-foreground"
                    >
                      <TechIcon name={item} />
                      {/* Las marcas (React, Docker...) no tienen traducción: se muestran tal cual */}
                      {t(`skills.items.${item}`, { defaultValue: item })}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="projects" eyebrow="03" title={t("projects.title")}>
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => {
            const title = t(`projects.items.${project.id}.title`);
            return (
              <li key={project.id}>
                <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/60">
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                  <p className="mb-4 flex-1 text-muted">
                    {t(`projects.items.${project.id}.description`)}
                  </p>
                  <ul
                    className="mb-4 flex flex-wrap gap-x-4 gap-y-2"
                    aria-label={t("projects.technologies")}
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent"
                      >
                        <TechIcon name={tag} className="size-3.5" />
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 text-sm">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("projects.codeLabel", { project: title })}
                        className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                      >
                        <GithubIcon className="size-4" />
                        {t("projects.code")}
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("projects.demoLabel", { project: title })}
                        className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                      >
                        {t("projects.demo")}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="contact" eyebrow="04" title={t("contact.title")}>
        <p className="mb-8 max-w-2xl text-lg text-muted">{t("contact.description")}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.links.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden="true" />
            {t("contact.email")}
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="size-4" />
            LinkedIn
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
        </div>
      </Section>
    </>
  );
}

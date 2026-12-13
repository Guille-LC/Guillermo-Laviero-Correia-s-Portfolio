import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { GithubIcon } from "@/components/icons";
import { TechIcon } from "@/components/tech-icon";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

export async function ProjectsContent({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.home, { keyPrefix: "projects" });

  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => {
        const title = t(`items.${project.id}.title`);
        return (
          <li key={project.id}>
            <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-7 transition-colors hover:border-accent/60">
              <h3 className="mb-3 text-2xl font-semibold">{title}</h3>
              <p className="mb-5 flex-1 text-xl leading-relaxed text-muted">
                {t(`items.${project.id}.description`)}
              </p>
              <ul className="mb-5 flex flex-wrap gap-x-5 gap-y-2" aria-label={t("technologies")}>
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex items-center gap-2 font-mono text-base text-accent"
                  >
                    <TechIcon name={tag} className="size-4" />
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="flex gap-5 text-lg">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("codeLabel", { project: title })}
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                  >
                    <GithubIcon className="size-5" />
                    {t("code")}
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("demoLabel", { project: title })}
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                  >
                    {t("demo")}
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

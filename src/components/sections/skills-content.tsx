import { Database, Monitor, Server, Sparkles, TrendingUp, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/portfolio";
import { TechIcon } from "@/components/tech-icon";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const skillIcons: Record<SkillGroup["id"], typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
  seo: TrendingUp,
  ai: Sparkles,
};

export async function SkillsContent({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.home, { keyPrefix: "skills" });

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {skillGroups.map((group) => {
        const Icon = skillIcons[group.id];
        return (
          // Si la cantidad de grupos es impar, el último ocupa las dos columnas
          <div
            key={group.id}
            className="rounded-xl border border-border bg-surface p-7 sm:odd:last:col-span-2"
          >
            <h3 className="mb-5 flex items-center gap-2.5 text-xl font-semibold">
              <Icon className="size-6 text-accent" aria-hidden="true" />
              {t(`groups.${group.id}`)}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 font-mono text-base text-muted transition-colors hover:border-accent/60 hover:text-foreground"
                >
                  <TechIcon name={item} className="size-5" />
                  {/* Las marcas (React, Docker...) no tienen traducción: se muestran tal cual */}
                  {t(`items.${item}`, { defaultValue: item })}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

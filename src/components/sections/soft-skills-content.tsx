import {
  Award,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mic,
  Shuffle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { softSkills, type SoftSkill } from "@/data/portfolio";
import { getTranslation } from "@/app/i18n";
import type { AvailableLanguages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

const softSkillIcons: Record<SoftSkill["id"], typeof Mic> = {
  communication: Mic,
  timeManagement: Clock,
  teamwork: Users,
  adaptability: Shuffle,
  empathy: HeartHandshake,
  mentoring: GraduationCap,
  responsibility: ShieldCheck,
};

export async function SoftSkillsContent({ lng }: { lng: AvailableLanguages }) {
  const { t } = await getTranslation(lng, TranslationFilesType.home, { keyPrefix: "soft-skills" });

  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {softSkills.map((skill) => {
        const Icon = softSkillIcons[skill.id];
        const title = t(`items.${skill.id}.title`);
        const certificates = skill.certificates ?? [];
        return (
          // Si la cantidad es impar, la última tarjeta ocupa las dos columnas
          <li
            key={skill.id}
            className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:gap-5 sm:p-7 sm:odd:last:col-span-2"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-2 text-2xl font-semibold">{title}</h3>
              <p className="text-xl leading-relaxed text-muted">{t(`items.${skill.id}.description`)}</p>
              {certificates.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-4">
                  {certificates.map((href, index) => (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("certificateLabel", { skill: title })}
                        className="inline-flex items-center gap-2 text-base font-medium text-accent hover:underline"
                      >
                        <Award className="size-5" aria-hidden="true" />
                        {t("certificate")}
                        {certificates.length > 1 && ` ${index + 1}`}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

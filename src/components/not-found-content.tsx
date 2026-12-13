"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslationPassive } from "@/app/i18n/client";
import { fallbackLng, isAvailableLanguage } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";

export function NotFoundContent() {
  const params = useParams<{ lng?: string }>();
  const lng = isAvailableLanguage(params.lng) ? params.lng : fallbackLng;
  const { t } = useTranslationPassive(lng, TranslationFilesType.common, { keyPrefix: "notFound" });

  return (
    <section className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-6 py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
      <p className="text-muted">{t("description")}</p>
      <Link href={`/${lng}`} className="text-accent underline-offset-4 hover:underline">
        {t("back")}
      </Link>
    </section>
  );
}

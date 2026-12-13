import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getLanguage, getTranslation } from "@/app/i18n";
import { fallbackLng, languages } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";
import { getSection, sectionPath, type SectionId } from "@/config/sections";

/**
 * Metadata de la página individual de una sección.
 * noindex por ahora: hasta que tenga contenido propio, repetiría lo que ya está en la landing.
 * TODO: quitar el noindex y sumarla a sitemap.ts cuando la página tenga contenido propio.
 */
export async function sectionMetadata(id: SectionId): Promise<Metadata> {
  const lng = await getLanguage();
  const { t } = await getTranslation(lng, TranslationFilesType.home);

  return {
    title: t(`${id}.title`),
    alternates: {
      canonical: sectionPath(lng, id),
      languages: {
        ...Object.fromEntries(languages.map((l) => [l, sectionPath(l, id)])),
        "x-default": sectionPath(fallbackLng, id),
      },
    },
    robots: { index: false, follow: true },
  };
}

/** Página individual de una sección: título (h1), volver al inicio y el contenido. */
export async function SectionPage({ id, children }: { id: SectionId; children: ReactNode }) {
  const lng = await getLanguage();
  const [{ t }, { t: tCommon }] = await Promise.all([
    getTranslation(lng, TranslationFilesType.home),
    getTranslation(lng, TranslationFilesType.common),
  ]);
  const { eyebrow } = getSection(id);

  return (
    <article className="mx-auto max-w-6xl px-6 py-16">
      <Link
        href={`/${lng}#${id}`}
        className="mb-10 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
        {tCommon("backHome")}
      </Link>
      <div className="mb-12 flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className="font-mono text-5xl font-bold tracking-tight text-accent sm:text-6xl"
        >
          {eyebrow}
        </span>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">{t(`${id}.title`)}</h1>
      </div>
      {children}
    </article>
  );
}

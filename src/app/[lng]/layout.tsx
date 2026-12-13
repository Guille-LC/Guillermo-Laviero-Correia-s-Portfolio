import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { Person, WithContext } from "schema-dts";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { InlineScript } from "@/components/inline-script";
import { DEFAULT_THEME, themeScript } from "@/lib/theme";
import { getLanguage, getTranslation } from "@/app/i18n";
import { fallbackLng, languages, ogLocales } from "@/app/i18n/settings";
import { TranslationFilesType } from "@/app/i18n/types/translation.types";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Las tres versiones del sitio se generan estáticamente en el build.
export function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

/** hreflang: le dice a Google que /es, /en y /pt son el mismo contenido en otro idioma. */
function languageAlternates() {
  return {
    ...Object.fromEntries(languages.map((l) => [l, `/${l}`])),
    "x-default": `/${fallbackLng}`,
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const lng = await getLanguage();

  const { t } = await getTranslation(lng, TranslationFilesType.seo);
  const title = t("title", { name: siteConfig.name });
  const description = t("description", { name: siteConfig.name });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.shortName}`,
    },
    description,
    keywords: [...(t("keywords", { returnObjects: true }) as string[]), siteConfig.name],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    alternates: {
      canonical: `/${lng}`,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      locale: ogLocales[lng],
      alternateLocale: languages.filter((l) => l !== lng).map((l) => ogLocales[l]),
      url: `/${lng}`,
      siteName: siteConfig.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

export default async function RootLayout({ children }: LayoutProps<"/[lng]">) {
  const language = await getLanguage();

  const [{ t }, { t: tSeo }] = await Promise.all([
    getTranslation(language, TranslationFilesType.common),
    getTranslation(language, TranslationFilesType.seo),
  ]);

  const personJsonLd: WithContext<Person> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: t("role"),
    description: tSeo("description", { name: siteConfig.name }),
    url: `${siteConfig.url}/${language}`,
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: ["TypeScript", "React", "Next.js", "Node.js"],
  };

  return (
    <html
      lang={language}
      data-theme={DEFAULT_THEME}
      // El script de tema cambia data-theme antes de hidratar: React debe aceptar el DOM.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Providers>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
          >
            {t("skipToContent")}
          </a>
          <Header lng={language} />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Footer lng={language} />
        </Providers>
      </body>
    </html>
  );
}

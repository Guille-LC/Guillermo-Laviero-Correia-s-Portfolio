import { useId } from "react";
import { getIconData, iconToSVG } from "@iconify/utils";
import { icons as logos } from "@iconify-json/logos";
import {
  Braces,
  Bug,
  FileText,
  Gauge,
  KeyRound,
  Link2,
  Search,
  Server,
  Webhook,
  type LucideIcon,
} from "lucide-react";

type TechIconSource =
  // Logo a color del set "logos" de Iconify (https://icon-sets.iconify.design/logos/)
  | { logo: string; invertOnDark?: boolean }
  // Ícono genérico de lucide para conceptos sin logo de marca
  | { lucide: LucideIcon };

const techIcons: Record<string, TechIconSource> = {
  JavaScript: { logo: "javascript" },
  TypeScript: { logo: "typescript-icon" },
  React: { logo: "react" },
  "Next.js": { logo: "nextjs-icon", invertOnDark: true },
  "Tailwind CSS": { logo: "tailwindcss-icon" },
  HTML: { logo: "html-5" },
  CSS: { logo: "css-3" },
  Sass: { logo: "sass" },
  "Node.js": { logo: "nodejs-icon" },
  Express: { lucide: Server },
  Java: { logo: "java" },
  restApis: { lucide: Webhook },
  auth: { lucide: KeyRound },
  PostgreSQL: { logo: "postgresql" },
  MongoDB: { logo: "mongodb-icon" },
  Firebase: { logo: "firebase-icon" },
  NoSQL: { lucide: Braces },
  Claude: { logo: "claude-icon" },
  "GitHub Copilot": { logo: "github-copilot", invertOnDark: true },
  Git: { logo: "git-icon" },
  Docker: { logo: "docker-icon" },
  Postman: { logo: "postman-icon" },
  Vercel: { logo: "vercel-icon", invertOnDark: true },
  SEO: { lucide: Search },
  onPageSeo: { lucide: FileText },
  offPageSeo: { lucide: Link2 },
  "Google Search Console": { logo: "google-search-console" },
  "Google Analytics": { logo: "google-analytics" },
  "Google Tag Manager": { logo: "google-tag-manager" },
  "Google Ads": { logo: "google-ads" },
  Moz: { lucide: Gauge },
  "Screaming Frog": { lucide: Bug },
};

/**
 * Renombra los ids internos del SVG (gradientes, máscaras) con un prefijo, para que no choquen
 * si el mismo logo aparece varias veces. Versión determinística de replaceIDs de Iconify,
 * que usa Math.random() y no se permite al prerenderizar.
 */
function prefixIds(body: string, prefix: string) {
  const ids = Array.from(body.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  return ids.reduce((svg, id) => {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return svg.replace(new RegExp(`([#;"])(${escaped})(["')]|\\.[a-z])`, "g"), `$1${prefix}-$2$3`);
  }, body);
}

type TechIconProps = {
  name: string;
  className?: string;
};

/**
 * Server Component: el SVG se genera en el servidor y queda en el HTML estático,
 * sin pedir íconos a la API de Iconify desde el navegador.
 */
export function TechIcon({ name, className = "size-4" }: TechIconProps) {
  // Prefijo estable para los ids internos del SVG (Math.random no se permite al prerenderizar)
  const idPrefix = `i${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const source = techIcons[name];
  if (!source) return null;

  if ("lucide" in source) {
    const Icon = source.lucide;
    return <Icon className={`${className} shrink-0 text-accent`} aria-hidden="true" />;
  }

  const data = getIconData(logos, source.logo);
  if (!data) return null;

  const { attributes, body } = iconToSVG(data);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={attributes.viewBox}
      aria-hidden="true"
      focusable="false"
      className={`${className} shrink-0 ${source.invertOnDark ? "dark:invert" : ""}`}
      // replaceIDs evita choques de ids (gradientes) entre íconos repetidos en la página
      dangerouslySetInnerHTML={{ __html: prefixIds(body, idPrefix) }}
    />
  );
}

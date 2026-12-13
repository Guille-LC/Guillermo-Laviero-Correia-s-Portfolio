import { NextResponse, type NextRequest } from "next/server";
import acceptLanguage from "accept-language";
import { cookieName, fallbackLng, isAvailableLanguage, languages } from "@/app/i18n/settings";

acceptLanguage.languages(languages);

export const config = {
  // Todo menos archivos internos de Next, rutas de API y archivos con extensión
  // (imágenes, robots.txt, sitemap.xml, manifest.webmanifest, favicon.ico...).
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};

/**
 * Si la URL no empieza con un idioma, redirige a /<idioma>/...
 * Orden para elegir el idioma: cookie → header Accept-Language → fallback (en).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const hasLanguage = languages.some(
    (lng) => pathname === `/${lng}` || pathname.startsWith(`/${lng}/`),
  );
  if (hasLanguage) return NextResponse.next();

  const cookieLng = request.cookies.get(cookieName)?.value;
  const lng = isAvailableLanguage(cookieLng)
    ? cookieLng
    : (acceptLanguage.get(request.headers.get("accept-language")) ?? fallbackLng);

  const url = request.nextUrl.clone();
  url.pathname = `/${lng}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

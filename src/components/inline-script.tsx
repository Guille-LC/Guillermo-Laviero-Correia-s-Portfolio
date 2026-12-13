"use client";

/**
 * <script> en línea que se ejecuta solo en el HTML del servidor (antes del primer pintado).
 * Si React lo renderiza en el cliente (por ejemplo, en la 404), sale como text/plain:
 * no se ejecuta y React no muestra la advertencia de "script tag" en consola.
 * Patrón de la guía oficial "Preventing flash before hydration".
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

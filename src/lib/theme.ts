export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "light";

/**
 * Aplica el tema guardado en <html> antes del primer pintado (evita el parpadeo).
 * `data-theme-chosen` indica que el usuario ya eligió un tema: oculta la animación
 * que invita a usar el toggle.
 */
export function applyStoredTheme() {
  try {
    const theme = localStorage.getItem(THEME_STORAGE_KEY);
    if (theme === "light" || theme === "dark") {
      const root = document.documentElement;
      root.setAttribute("data-theme", theme);
      root.setAttribute("data-theme-chosen", "");
    }
  } catch {
    // localStorage no disponible (modo privado estricto, etc.)
  }
}

// Versión en texto del mismo código, para el <script> en línea del layout.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark"){var d=document.documentElement;d.setAttribute("data-theme",t);d.setAttribute("data-theme-chosen","")}}catch(e){}})()`;

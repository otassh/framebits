export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "framebits:theme:v1";

/** The design starts dark; a stored choice always wins over the default. */
export function resolveInitialTheme(stored: string | null): Theme {
  return stored === "light" ? "light" : "dark";
}

export function parseStoredTheme(raw: string | null): Theme | null {
  return raw === "dark" || raw === "light" ? raw : null;
}

export function nextTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}

/** Label shown on the toggle: the mode you switch *to* (as in the design). */
export function themeToggleLabel(theme: Theme): string {
  return theme === "dark" ? "Light mode" : "Dark mode";
}

export function themeColor(theme: Theme): string {
  return theme === "dark" ? "#0F0E1D" : "#EEF0F6";
}

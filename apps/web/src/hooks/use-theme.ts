import { useEffect, useLayoutEffect, useState } from "react";
import {
  THEME_STORAGE_KEY,
  nextTheme,
  resolveInitialTheme,
  themeColor,
  type Theme,
} from "../lib/theme.js";

// Apply the theme before first paint in the browser; degrade to a plain
// effect where `window` does not exist (static rendering in tests).
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function readStoredThemeRaw(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Site-wide light/dark theme. Starts dark (as in the design) unless a
 * stored choice says otherwise; toggling persists the choice. The theme is
 * mirrored onto `<html data-theme>` so every stylesheet can key off it.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [theme, setTheme] = useState<Theme>(() =>
    resolveInitialTheme(typeof window === "undefined" ? null : readStoredThemeRaw()),
  );

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute("content", themeColor(theme));
  }, [theme]);

  const toggleTheme = (): void => {
    setTheme((current) => {
      const next = nextTheme(current);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* Storage can be disabled; the toggle still applies for the session. */
      }
      return next;
    });
  };

  return { theme, toggleTheme };
}

import { describe, expect, it } from "vitest";
import {
  THEME_STORAGE_KEY,
  nextTheme,
  parseStoredTheme,
  resolveInitialTheme,
  themeColor,
  themeToggleLabel,
} from "./theme.js";

describe("site theme", () => {
  it("defaults to dark and honors a stored light choice", () => {
    expect(resolveInitialTheme(null)).toBe("dark");
    expect(resolveInitialTheme("dark")).toBe("dark");
    expect(resolveInitialTheme("light")).toBe("light");
    expect(resolveInitialTheme("bogus")).toBe("dark");
  });

  it("only accepts exact stored values", () => {
    expect(parseStoredTheme("dark")).toBe("dark");
    expect(parseStoredTheme("light")).toBe("light");
    expect(parseStoredTheme(" system ")).toBeNull();
    expect(parseStoredTheme(null)).toBeNull();
  });

  it("toggles and labels the destination mode", () => {
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
    expect(themeToggleLabel("dark")).toBe("Light mode");
    expect(themeToggleLabel("light")).toBe("Dark mode");
  });

  it("matches the design background colors", () => {
    expect(themeColor("dark")).toBe("#0F0E1D");
    expect(themeColor("light")).toBe("#EEF0F6");
    expect(THEME_STORAGE_KEY).toBe("framebits:theme:v1");
  });
});

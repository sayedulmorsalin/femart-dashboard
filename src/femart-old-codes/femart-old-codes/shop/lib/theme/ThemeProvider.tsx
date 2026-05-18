"use client";

// ─── Theme Provider ────────────────────────────────────────────────────
// React context that provides theme tokens and full definitions.
// Injects CSS custom properties on <html> to avoid layout flicker.

import { useEffect, useMemo } from "react";
import type { ThemeName } from "@/lib/shop/types";
import { getThemeDefinition, themeToCSSVariables } from "@/themes/registry";
import { ThemeContext, ActiveThemeContext } from "./theme-context";

interface ThemeProviderProps {
  themeName: ThemeName;
  children: React.ReactNode;
}

export function ThemeProvider({ themeName, children }: ThemeProviderProps) {
  const themeDefinition = useMemo(() => getThemeDefinition(themeName), [themeName]);
  const tokens = themeDefinition.tokens;

  // Legacy context value
  const legacyValue = useMemo(() => ({
    theme: tokens,
    themeName: themeName,
  }), [tokens, themeName]);

  // Inject CSS variables on the <html> element BEFORE render
  useEffect(() => {
    const cssVars = themeToCSSVariables(tokens);
    const root = document.documentElement;

    // Apply all CSS custom properties
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    // Add theme name as data attribute for conditional CSS
    root.setAttribute("data-theme", themeName);

    // Cleanup: remove vars on theme change
    return () => {
      Object.keys(cssVars).forEach((key) => {
        root.style.removeProperty(key);
      });
    };
  }, [tokens, themeName]);

  return (
    <ThemeContext.Provider value={legacyValue}>
      <ActiveThemeContext.Provider value={themeDefinition}>
        {children}
      </ActiveThemeContext.Provider>
    </ThemeContext.Provider>
  );
}

// Re-export hooks from leaf file for convenience
export { useTheme, useActiveTheme } from "./theme-context";

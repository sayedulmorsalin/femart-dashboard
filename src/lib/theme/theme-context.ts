"use client";

import { createContext, useContext } from "react";
import type { ThemeTokens, ThemeDefinition } from "@/themes/types";
import type { ThemeName } from "@/lib/shop/types";

export interface ThemeContextType {
  theme: ThemeTokens;
  themeName: ThemeName;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);
export const ActiveThemeContext = createContext<ThemeDefinition | null>(null);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}

export function useActiveTheme(): ThemeDefinition {
  const context = useContext(ActiveThemeContext);
  if (!context) throw new Error("useActiveTheme must be used within an ActiveThemeProvider");
  return context;
}

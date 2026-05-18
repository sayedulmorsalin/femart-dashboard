"use client";

// ─── Theme Registry ────────────────────────────────────────────────────
// Central registry mapping theme names to full ThemeDefinitions.

import type { ThemeName } from "@/lib/shop/types";
import type { ThemeTokens, ThemeDefinition } from "./types";

// Import theme definitions
import { basicTheme } from "./basic";
import { premiumTheme } from "./premium";
import { elegantTheme } from "./elegant";

// ── Registry Helper ──
// Returns the full theme definition for a given theme name.
export function getThemeDefinition(name: ThemeName): ThemeDefinition {
  const themes: Record<string, ThemeDefinition> = {
    basic: basicTheme,
    premium: premiumTheme,
    elegant: elegantTheme,
  };

  const theme = themes[name] || themes.basic;

  // Fallback if the requested theme is missing keys
  if (!theme || !theme.components || !theme.layouts) {
    console.warn(`[ThemeRegistry] Theme "${name}" is incomplete. Falling back to basic.`);
    return basicTheme;
  }

  return theme;
}

export function getThemeTokens(name: ThemeName): ThemeTokens {
  return getThemeDefinition(name).tokens;
}

/**
 * Converts theme tokens into CSS custom properties for injection.
 */
export function themeToCSSVariables(tokens: ThemeTokens): Record<string, string> {
  if (!tokens) return {};
  
  return {
    // ── Core Colors ──
    "--background": tokens.colors.background,
    "--foreground": tokens.colors.foreground,
    "--card": tokens.colors.card,
    "--card-foreground": tokens.colors.cardForeground,
    "--primary": tokens.colors.primary,
    "--primary-foreground": tokens.colors.primaryForeground,
    "--secondary": tokens.colors.secondary,
    "--secondary-foreground": tokens.colors.secondaryForeground,
    "--muted": tokens.colors.muted,
    "--muted-foreground": tokens.colors.mutedForeground,
    "--accent": tokens.colors.accent,
    "--accent-foreground": tokens.colors.accentForeground,
    "--border": tokens.colors.border,
    "--ring": tokens.colors.ring,
    "--destructive": tokens.colors.destructive,

    // ── Theme-Specific Extended Vars ──
    "--theme-hero-overlay": tokens.colors.heroOverlay,
    "--theme-hero-overlay-via": tokens.colors.heroOverlayVia,
    "--theme-footer-bg": tokens.colors.footerBg,
    "--theme-footer-text": tokens.colors.footerText,
    "--theme-gold": tokens.colors.gold,

    // ── Typography ──
    "--theme-heading-font": tokens.typography.headingFont,
    "--theme-body-font": tokens.typography.bodyFont,
    "--theme-heading-weight": tokens.typography.headingWeight,
    "--theme-heading-tracking": tokens.typography.headingTracking,
    "--theme-body-size": tokens.typography.bodySize,
    "--theme-heading-style": tokens.typography.headingStyle,

    // ── Layout ──
    "--radius": tokens.layout.borderRadius,
    "--theme-card-radius": tokens.layout.cardRadius,
    "--theme-hero-radius": tokens.layout.heroRadius,
    "--theme-button-radius": tokens.layout.buttonRadius,
    "--theme-container-padding": tokens.layout.containerPadding,
    "--theme-section-gap": tokens.layout.sectionGap,

    // ── Component Dimensions ──
    "--theme-navbar-height": tokens.components.navbar.height,
    "--theme-navbar-logo-size": tokens.components.navbar.logoSize,
    "--theme-hero-height": tokens.components.hero.height,
    "--theme-hero-mobile-height": tokens.components.hero.mobileHeight,
    "--theme-card-aspect": tokens.components.productCard.imageAspect,
  };
}

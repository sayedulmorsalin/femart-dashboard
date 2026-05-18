// ─── Theme Type Definitions ────────────────────────────────────────────
// Full UI theming system types.
// ThemeDefinition = tokens + components + layouts.
//
// ProductCard & ProductGrid are SHARED across all themes.
// Only chrome/shell components differ per theme.

import type { ThemeName, HomepageSnapshot } from "@/lib/shop/types";
import type { ComponentType } from "react";

// ── Design Token Interfaces ──

export interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  ring: string;
  destructive: string;
  heroOverlay: string;
  heroOverlayVia: string;
  footerBg: string;
  footerText: string;
  gold: string;
}

export interface ThemeTypography {
  headingFont: string;
  bodyFont: string;
  headingWeight: string;
  headingTracking: string;
  bodySize: string;
  headingStyle: string;
}

export interface ThemeLayout {
  borderRadius: string;
  cardRadius: string;
  heroRadius: string;
  buttonRadius: string;
  containerPadding: string;
  sectionGap: string;
}

export interface ThemeComponentVariants {
  navbar: {
    height: string;
    logoSize: string;
    style: "clean" | "editorial" | "minimal";
  };
  hero: {
    height: string;
    mobileHeight: string;
    overlayStyle: "gradient" | "cinematic" | "vignette";
    ctaStyle: "bordered" | "filled" | "outlined";
    badgeText: string;
  };
  productCard: {
    imageAspect: string;
    showBadge: boolean;
    hoverEffect: "scale" | "lift" | "fade";
    actionStyle: "semicircle" | "overlay" | "underline";
  };
  footer: {
    style: "standard" | "editorial" | "minimal";
    columns: number;
  };
  announcement: {
    style: "solid" | "minimal" | "elegant";
  };
}

export interface ThemeTokens {
  name: ThemeName;
  label: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  layout: ThemeLayout;
  components: ThemeComponentVariants;
}

// ── Theme-Specific Component Map ──
// These components can differ per theme.
// Themes provide their own implementation of these for unique visual styles.

export interface ThemeComponentMap {
  Navbar: ComponentType<ThemedNavbarProps>;
  Footer: ComponentType<ThemedFooterProps>;
  HeroCarousel: ComponentType<ThemedHeroCarouselProps>;
  AnnouncementBar: ComponentType<ThemedAnnouncementBarProps>;
  PromoBanner: ComponentType<ThemedPromoBannerProps>;
  ProductCard: ComponentType<any>;
  ProductGrid: ComponentType<any>;
}

export interface ThemedNavbarProps {}
export interface ThemedFooterProps {}
export interface ThemedHeroCarouselProps {}
export interface ThemedAnnouncementBarProps {}
export interface ThemedPromoBannerProps {}

// ── Layout Props ──

export interface HomeLayoutProps {
  data: HomepageSnapshot;
}

// ── Layout Map ──

export interface ThemeLayoutMap {
  HomeLayout: ComponentType<HomeLayoutProps>;
}

// ── Full Theme Definition ──
// Combines tokens, components, and layouts into a single theme unit.

export interface ThemeDefinition {
  tokens: ThemeTokens;
  components: ThemeComponentMap;
  layouts: ThemeLayoutMap;
}

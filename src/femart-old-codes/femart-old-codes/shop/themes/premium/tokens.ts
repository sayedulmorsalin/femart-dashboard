// ─── Premium Theme — Design Tokens ────────────────────────────────────
// Elevated, editorial, luxury. Deep navy + warm gold accents.
// Sharp lines, generous white space, cinematic hero sections.

import type { ThemeTokens } from "../types";

export const premiumTokens: ThemeTokens = {
  name: "premium",
  label: "Premium",

  // ── Colors ──
  colors: {
    background: "#F2F2F0",
    foreground: "#1A1A2E",
    card: "#FFFFFF",
    cardForeground: "#1A1A2E",
    primary: "#1A1A2E",
    primaryForeground: "#FFFFFF",
    secondary: "#E8E5DF",
    secondaryForeground: "#1A1A2E",
    muted: "#EFECE8",
    mutedForeground: "#5A5A6A",
    accent: "#C9A96E",
    accentForeground: "#1A1A2E",
    border: "#DEDAD0",
    ring: "#C9A96E",
    destructive: "#DC2626",
    // Theme-specific accents
    heroOverlay: "rgba(26, 26, 46, 0.85)",
    heroOverlayVia: "rgba(26, 26, 46, 0.35)",
    footerBg: "#1A1A2E",
    footerText: "#D4D0C8",
    gold: "#C9A96E",
  },

  // ── Typography ──
  typography: {
    headingFont: "var(--font-asul)",
    bodyFont: "var(--font-inter)",
    headingWeight: "700",
    headingTracking: "-0.03em",
    bodySize: "14px",
    headingStyle: "normal",
  },

  // ── Spacing & Layout ──
  layout: {
    borderRadius: "0.5rem",
    cardRadius: "0.75rem",
    heroRadius: "1rem",
    buttonRadius: "0",
    containerPadding: "1.5rem",
    sectionGap: "4rem",
  },

  // ── Component Variants ──
  components: {
    navbar: {
      height: "64px",
      logoSize: "1.75rem",
      style: "editorial",
    },
    hero: {
      height: "560px",
      mobileHeight: "440px",
      overlayStyle: "cinematic",
      ctaStyle: "filled",
      badgeText: "Exclusive Collection",
    },
    productCard: {
      imageAspect: "1/1",
      showBadge: true,
      hoverEffect: "scale",
      actionStyle: "semicircle",
    },
    footer: {
      style: "editorial",
      columns: 4,
    },
    announcement: {
      style: "minimal",
    },
  },
};

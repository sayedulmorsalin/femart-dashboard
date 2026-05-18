// ─── Elegant Theme — Design Tokens ────────────────────────────────────
// Refined minimalist luxury. Warm cream + charcoal with rose gold accents.
// Ultra-clean lines, serif typography, whisper-soft animations.

import type { ThemeTokens } from "../types";

export const elegantTokens: ThemeTokens = {
  name: "elegant",
  label: "Elegant",

  // ── Colors ──
  colors: {
    background: "#F5F2EF",
    foreground: "#2C2C2C",
    card: "#FFFFFF",
    cardForeground: "#2C2C2C",
    primary: "#8B6F5E",
    primaryForeground: "#FFFFFF",
    secondary: "#EDE7E2",
    secondaryForeground: "#2C2C2C",
    muted: "#F0EAE5",
    mutedForeground: "#635952",
    accent: "#C4A882",
    accentForeground: "#2C2C2C",
    border: "#E0D5CC",
    ring: "#C4A882",
    destructive: "#B91C1C",
    // Theme-specific accents
    heroOverlay: "rgba(44, 44, 44, 0.75)",
    heroOverlayVia: "rgba(44, 44, 44, 0.25)",
    footerBg: "#2C2C2C",
    footerText: "#D4CCC4",
    gold: "#C4A882",
  },

  // ── Typography ──
  typography: {
    headingFont: "var(--font-asul)",
    bodyFont: "var(--font-inter)",
    headingWeight: "700",
    headingTracking: "-0.01em",
    bodySize: "15px",
    headingStyle: "italic",
  },

  // ── Spacing & Layout ──
  layout: {
    borderRadius: "0.25rem",
    cardRadius: "0.25rem",
    heroRadius: "0",
    buttonRadius: "0",
    containerPadding: "2rem",
    sectionGap: "5rem",
  },

  // ── Component Variants ──
  components: {
    navbar: {
      height: "70px",
      logoSize: "2rem",
      style: "minimal",
    },
    hero: {
      height: "600px",
      mobileHeight: "480px",
      overlayStyle: "vignette",
      ctaStyle: "outlined",
      badgeText: "Atelier Collection",
    },
    productCard: {
      imageAspect: "1/1",
      showBadge: true,
      hoverEffect: "scale",
      actionStyle: "semicircle",
    },
    footer: {
      style: "minimal",
      columns: 3,
    },
    announcement: {
      style: "elegant",
    },
  },
};

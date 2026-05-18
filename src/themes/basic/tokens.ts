// ─── Basic Theme — Design Tokens ──────────────────────────────────────
// Clean, accessible, functional. Good for budget-friendly shops.
// Current purple palette — the original Femart look.

import type { ThemeTokens } from "../types";

export const basicTokens: ThemeTokens = {
  name: "basic",
  label: "Basic",

  // ── Colors ──
  colors: {
    background: "#F8F7FA",
    foreground: "#2D1A3D",
    card: "#FFFFFF",
    cardForeground: "#2D1A3D",
    primary: "#9F84D6",
    primaryForeground: "#FFFFFF",
    secondary: "#E2D3FF",
    secondaryForeground: "#2D1A3D",
    muted: "#F4EFFF",
    mutedForeground: "#5D5170",
    accent: "#E2D3FF",
    accentForeground: "#1A1225",
    border: "#EBE4F5",
    ring: "#9F84D6",
    destructive: "#EF4444",
    // Theme-specific accents
    heroOverlay: "rgba(45, 26, 61, 0.80)",
    heroOverlayVia: "rgba(45, 26, 61, 0.30)",
    footerBg: "#2D1A3D",
    footerText: "#E2D3FF",
    gold: "#C5A059",
  },

  // ── Typography ──
  typography: {
    headingFont: "var(--font-asul)",
    bodyFont: "var(--font-inter)",
    headingWeight: "700",
    headingTracking: "-0.02em",
    bodySize: "14px",
    headingStyle: "normal",
  },

  // ── Spacing & Layout ──
  layout: {
    borderRadius: "0.85rem",
    cardRadius: "1rem",
    heroRadius: "2rem",
    buttonRadius: "0",
    containerPadding: "1rem",
    sectionGap: "1rem",
  },

  // ── Component Variants ──
  components: {
    navbar: {
      height: "60px",
      logoSize: "1.5rem",
      style: "clean",
    },
    hero: {
      height: "500px",
      mobileHeight: "400px",
      overlayStyle: "gradient",
      ctaStyle: "bordered",
      badgeText: "Premium Edition",
    },
    productCard: {
      imageAspect: "1/1",
      showBadge: true,
      hoverEffect: "scale",
      actionStyle: "semicircle",
    },
    footer: {
      style: "standard",
      columns: 4,
    },
    announcement: {
      style: "solid",
    },
  },
};

// ─── Elegant Theme Definition ─────────────────────────────────────────
import type { ThemeDefinition } from "../types";
import { elegantTokens } from "./tokens";

// Import components DIRECTLY
import { ElegantNavbar } from "./components/Navbar";
import { ElegantFooter } from "./components/Footer";
import { ElegantHeroCarousel } from "./components/HeroCarousel";
import { ElegantAnnouncementBar } from "./components/AnnouncementBar";
import { ElegantPromoBanner } from "./components/PromoBanner";
import { ElegantHomeLayout } from "./layouts/HomeLayout";

// Import shared components as defaults
import { ProductCard } from "@/components/product-card";
import { ProductGrid } from "@/components/product-grid";

export const elegantTheme: ThemeDefinition = {
  tokens: elegantTokens,
  components: {
    Navbar: ElegantNavbar,
    Footer: ElegantFooter,
    HeroCarousel: ElegantHeroCarousel,
    AnnouncementBar: ElegantAnnouncementBar,
    PromoBanner: ElegantPromoBanner,
    ProductCard: ProductCard,
    ProductGrid: ProductGrid,
  },
  layouts: {
    HomeLayout: ElegantHomeLayout,
  },
};

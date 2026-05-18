// ─── Premium Theme Definition ─────────────────────────────────────────
import type { ThemeDefinition } from "../types";
import { premiumTokens } from "./tokens";

// Import components DIRECTLY
import { PremiumNavbar } from "./components/Navbar";
import { PremiumFooter } from "./components/Footer";
import { PremiumHeroCarousel } from "./components/HeroCarousel";
import { PremiumAnnouncementBar } from "./components/AnnouncementBar";
import { PremiumPromoBanner } from "./components/PromoBanner";
import { PremiumHomeLayout } from "./layouts/HomeLayout";

// Import shared components as defaults
import { ProductCard } from "@/components/product-card";
import { ProductGrid } from "@/components/product-grid";

export const premiumTheme: ThemeDefinition = {
  tokens: premiumTokens,
  components: {
    Navbar: PremiumNavbar,
    Footer: PremiumFooter,
    HeroCarousel: PremiumHeroCarousel,
    AnnouncementBar: PremiumAnnouncementBar,
    PromoBanner: PremiumPromoBanner,
    ProductCard: ProductCard,
    ProductGrid: ProductGrid,
  },
  layouts: {
    HomeLayout: PremiumHomeLayout,
  },
};

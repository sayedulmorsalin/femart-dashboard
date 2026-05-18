// ─── Basic Theme Definition ───────────────────────────────────────────
import type { ThemeDefinition } from "../types";
import { basicTokens } from "./tokens";

// Import components DIRECTLY
import { BasicNavbar } from "./components/Navbar";
import { BasicFooter } from "./components/Footer";
import { BasicHeroCarousel } from "./components/HeroCarousel";
import { BasicAnnouncementBar } from "./components/AnnouncementBar";
import { BasicPromoBanner } from "./components/PromoBanner";
import { BasicHomeLayout } from "./layouts/HomeLayout";

// Import shared components as defaults
import { ProductCard } from "@/components/product-card";
import { ProductGrid } from "@/components/product-grid";

export const basicTheme: ThemeDefinition = {
  tokens: basicTokens,
  components: {
    Navbar: BasicNavbar,
    Footer: BasicFooter,
    HeroCarousel: BasicHeroCarousel,
    AnnouncementBar: BasicAnnouncementBar,
    PromoBanner: BasicPromoBanner,
    ProductCard: ProductCard,
    ProductGrid: ProductGrid,
  },
  layouts: {
    HomeLayout: BasicHomeLayout,
  },
};

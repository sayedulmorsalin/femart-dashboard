// ─── Multi-Tenant Shop Types ───────────────────────────────────────────
// Core types for the multi-tenant SaaS e-commerce platform

export type ThemeName = "basic" | "premium" | "elegant";

export interface ShopConfig {
  shopId: string;
  shopName: string;
  logo?: string;
  tagline?: string;
  theme: ThemeName;
  currency?: string;
  whatsapp?: string;
  carouselImages?: string[];
  carouselImageText?: Record<string, [string, string]>;
  categories?: string[];
  sectionList?: string[];
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    website?: string;
  };
  announcement?: {
    text: string;
    enabled: boolean;
  };
  promobanner?: {
    text: string;
    subtext?: string;
    buttonLink?: string;
    enabled: boolean;
  };
  // Dynamic product sections (KV snapshot data can sometimes be embedded here)
  [key: string]: any;
}

export interface HomepageSnapshot {
  hero: HeroBanner[];
  featured: SnapshotProduct[];
  newArrival: SnapshotProduct[];
  hotDeals: SnapshotProduct[];
  otherProducts: SnapshotProduct[];
  categories: SnapshotCategory[];
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  theme: "dark" | "light";
}

export interface SnapshotProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  discountPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: string[];
  stock: number;
  category: string;
  isFlashDeal: boolean;
  isNewArrival?: boolean;
  badge?: string;
  sizes?: string[];
}

export interface SnapshotCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface BootstrapResponse {
  config: ShopConfig;
  homepage: HomepageSnapshot;
}

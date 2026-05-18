"use client";

// ─── Basic Home Layout ─────────────────────────────────────────────────
// Bento grid: Hero (8 cols) + Category Tiles (4 cols)
// Then horizontal scroll product sections + promo banner.
// Original Femart homepage structure.
//
// ProductGrid & ProductCard are SHARED across all themes.
// Only HeroCarousel and PromoBanner come from the theme.

import { motion } from "framer-motion";
import { CategoryIconNav } from "@/components/category-icon-nav";
import { ProductGrid } from "@/components/product-grid";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { useShopConfig } from "@/lib/shop/shop-context";
import type { HomeLayoutProps } from "@/themes/types";

export function BasicHomeLayout({ data }: HomeLayoutProps) {
  const { components } = useActiveTheme();
  const config = useShopConfig();
  const { HeroCarousel, PromoBanner } = components;

  // Dynamic sections from config, or default fallback
  const sectionList = config?.sectionList || ["Featured", "New Arrivals", "Hot Deals"];

  const renderSection = (sectionName: string) => {
    // 1. Normalize name for lookup
    const pascalKey = sectionName.replace(/\s+/g, ""); // "New Arrivals" -> "NewArrivals"
    const camelKey = pascalKey.charAt(0).toLowerCase() + pascalKey.slice(1); // "NewArrivals" -> "newArrivals"

    // 2. Normalize for Snapshot specifically (e.g. "newArrival" instead of "newArrivals")
    let snapshotKey = camelKey;
    if (camelKey === "newArrivals") snapshotKey = "newArrival";

    // 3. Try to find products in order of priority:
    // a) config["New Arrivals"]
    // b) config["NewArrivals"]
    // c) config["newArrivals"]
    // d) data["newArrival"] (snapshot)
    const products =
      (config ? (config as any)[sectionName] : null) ||
      (config ? (config as any)[pascalKey] : null) ||
      (config ? (config as any)[camelKey] : null) ||
      (data as any)[snapshotKey] ||
      [];

    if (!products.length) return null;

    // 4. Determine layout & limit based on section name
    const isAllProducts = sectionName.toLowerCase() === "all products";
    const layout = isAllProducts ? "grid" : "scroll";
    const limit = isAllProducts ? 11 : 6;
    const title = sectionName;
    const subtitle = `Explore our ${sectionName.toLowerCase()} collection`;
    const viewAllLink = `/view-all/${camelKey.toLowerCase()}/`;

    // Normalize type for ProductGrid union
    let gridType: any = camelKey;
    if (camelKey === "newArrivals") gridType = "new-arrivals";
    if (camelKey === "hotDeals") gridType = "hot-deals";

    return (
      <motion.section
        key={sectionName}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-4 py-10 lg:px-6"
      >
        <div className="relative">
          {/* Decorative background text for each section */}
          <div className="absolute -left-4 -top-10 select-none text-8xl font-bold text-primary/5 opacity-20">
            {sectionName.split(" ")[0]}
          </div>
          <ProductGrid
            type={gridType}
            title={title}
            subtitle={subtitle}
            products={products}
            limit={limit}
            layout={layout}
            viewAllLink={viewAllLink}
            showViewAllCard={isAllProducts}
          />
        </div>
      </motion.section>
    );
  };

  return (
    <div className="relative overflow-hidden bg-[#FAF9F6]">
      {/* Editorial Stage */}
      <section className="relative mx-auto max-w-7xl px-4 py-5 lg:px-6">
        <div className="flex flex-col lg:flex-row gap-10 items-stretch">

          {/* Hero Stage (Carousel) */}
          <div className="relative w-full lg:w-[65%] ">
            <div className="h-full overflow-hidden rounded-[2.5rem] shadow-lg border-4 border-white">
              <HeroCarousel />
            </div>
          </div>

          {/* Discovery Vault (Categories) */}
          <div className="w-full lg:w-[35%]">
            <CategoryIconNav />
          </div>

        </div>
      </section>

      {/* Product Sections */}
      <div className="  pt-4">
        {sectionList
          .filter(s => s.toLowerCase() !== "all products")
          .map((section) => renderSection(section))}
      </div>

      {/* Divider & Promo — Must be before All Products */}
      {config?.promobanner?.enabled && (
        <div className="py-4">
          <div className="mx-auto max-w-7xl px-4 lg:px-6 ">
            <hr className="border-border/50" />
          </div>
          <PromoBanner />
        </div>
      )}

      {/* All Products — Always at the bottom as per user logic */}
      {(() => {
        const allProducts =
          (config as any)?.AllProducts ||
          (config as any)?.allProducts ||
          data?.otherProducts ||
          [];

        if (!allProducts.length) return null;

        return (
          <motion.section
            key="all-products"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-7xl px-4 py-5 lg:px-6"
          >
            <ProductGrid
              type="all-products"
              title="All Products"
              subtitle="Explore our full collection"
              products={allProducts}
              limit={11}
              layout="grid"
              viewAllLink="/view-all/all-products/"
              showViewAllCard
            />
          </motion.section>
        );
      })()}
    </div>
  );
}

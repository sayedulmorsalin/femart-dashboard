"use client";

// ─── Premium Home Layout ───────────────────────────────────────────────
// Full-width hero, editorial gallery for categories, generous white space.
// Focus on atmospheric storytelling and boutique feel.

import { motion } from "framer-motion";
import { CategoryStories } from "@/components/category-stories";
import { ProductGrid } from "@/components/product-grid";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import type { HomeLayoutProps } from "@/themes/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PremiumHomeLayout({ data }: HomeLayoutProps) {
  const homepage = useHomepage();
  const config = useShopConfig();
  const { components } = useActiveTheme();
  const { HeroCarousel, PromoBanner } = components;

  const rawCategories = (config?.topCategories || config?.categories || homepage?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    return cat;
  });

  const sectionList = config?.sectionList || ["Featured", "New Arrivals"];
  const shopName = config?.shopName || "Femart";

  const renderSection = (sectionName: string, index: number) => {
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
    const subtitle = `Curated ${sectionName.toLowerCase()} collection from our atelier`;
    const viewAllLink = `/view-all/${camelKey.toLowerCase()}`;

    // Normalize type for ProductGrid union
    let gridType: any = camelKey;
    if (camelKey === "newArrivals") gridType = "new-arrivals";
    if (camelKey === "hotDeals") gridType = "hot-deals";

    return (
      <section key={sectionName} className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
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
      </section>
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <HeroCarousel />
      </section>

      {/* Premium Category Gallery (Luxury Feel) */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--theme-gold)]">The {shopName}&apos;s Atelier</span>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl">Top Categories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.slice(0, 3).map((cat: any, index: number) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-secondary/30"
            >
              <img
                src={`https://picsum.photos/seed/${cat.id}-premium/800/1200`}
                alt={cat.name}
                className="size-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              <div className="absolute inset-0 flex flex-col items-center justify-end p-12 text-center text-white">
                <span className="mb-4 text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--theme-gold)]">Signature</span>
                <h3 className="font-serif text-3xl font-bold italic tracking-tight">{cat.name}</h3>
                <div className="mt-6 h-px w-0 bg-white transition-all duration-700 group-hover:w-20" />
                <Link
                  href={`/view-all/${cat.id}`}
                  className="mt-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] opacity-0 translate-y-4 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  Explore <ArrowRight className="size-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Divider */}
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex items-center gap-6">
          <div className="h-px flex-1 bg-[var(--theme-gold)]/15" />
          <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-[var(--theme-gold)]/40">Exclusive Selection</span>
          <div className="h-px flex-1 bg-[var(--theme-gold)]/15" />
        </div>
      </div>

      {/* Dynamic Product Sections */}
      <div className="space-y-2">
        {sectionList
          .filter(s => s.toLowerCase() !== "all products")
          .map((section, idx) => renderSection(section, idx))}
      </div>

      {/* Promo Banner with Premium styling */}
      {config?.promobanner?.enabled && <PromoBanner />}

      {/* All Products */}
      {(() => {
        const allProducts =
          (config as any)?.AllProducts ||
          (config as any)?.allProducts ||
          data?.otherProducts ||
          [];

        if (!allProducts.length) return null;

        return (
          <section className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
            <ProductGrid
              type="all-products"
              title="The Full Collection"
              subtitle="Explore every piece in our catalog"
              products={allProducts}
              limit={11}
              layout="grid"
              viewAllLink="/view-all/all-products"
              showViewAllCard
            />
          </section>
        );
      })()}
    </>
  );
}


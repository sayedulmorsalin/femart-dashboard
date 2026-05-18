"use client";

// ─── Elegant Home Layout ───────────────────────────────────────────────
// Art Gallery aesthetic: Centered Hero -> Minimalist Index -> Masonry Grid.
// Focus on white space, thin lines, and refined serif typography.

import { motion } from "framer-motion";
import { CategoryStories } from "@/components/category-stories";
import { ProductGrid } from "@/components/product-grid";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import type { HomeLayoutProps } from "@/themes/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ElegantHomeLayout({ data }: HomeLayoutProps) {
  const homepage = useHomepage();
  const config = useShopConfig();
  const { components } = useActiveTheme();
  const { HeroCarousel, PromoBanner } = components;

  const rawCategories = config?.curatedBySubject || config?.topCategories || config?.categories || homepage?.categories || [];
  const categories = rawCategories.map((cat: any) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    return cat;
  });

  const sectionList = config?.sectionList || ["Featured", "New Arrivals"];
  const shopName = config?.shopName || "Femart";

  const renderSection = (sectionName: string, index: number) => {
    // Normalize keys
    const pascalKey = sectionName.replace(/\s+/g, "");
    const camelKey = pascalKey.charAt(0).toLowerCase() + pascalKey.slice(1);

    let snapshotKey = camelKey;
    if (camelKey === "newArrivals") snapshotKey = "newArrival";

    const products =
      (config ? (config as any)[sectionName] : null) ||
      (config ? (config as any)[pascalKey] : null) ||
      (config ? (config as any)[camelKey] : null) ||
      (data as any)[snapshotKey] ||
      [];

    if (!products.length) return null;

    const isAllProducts = sectionName.toLowerCase() === "all products";
    const layout = isAllProducts ? "grid" : "scroll";
    const title = sectionName;
    const viewAllLink = `/view-all/${camelKey.toLowerCase()}`;

    // Normalize type for ProductGrid union
    let gridType: any = camelKey;
    if (camelKey === "newArrivals") gridType = "new-arrivals";
    if (camelKey === "hotDeals") gridType = "hot-deals";

    return (
      <section key={sectionName} className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="mb-6 flex justify-center">
          <div className="h-px w-20 bg-primary/20 self-center" />
          <h2 className="mx-10 font-serif text-3xl font-light italic text-primary">{title}</h2>
          <div className="h-px w-20 bg-primary/20 self-center" />
        </div>
        <ProductGrid
          type={gridType}
          title=""
          subtitle=""
          products={products}
          limit={6}
          layout={layout}
          viewAllLink={viewAllLink}
          showViewAllCard={isAllProducts}
        />
      </section>
    );
  };

  return (
    <div className="bg-[#FDF9F6] text-primary">
      {/* Centered Cinematic Hero */}
      <section className="mx-auto max-w-7xl px-4 py-4 lg:px-8">
        <HeroCarousel />
      </section>

      {/* Stories — removed as per request for consistency */}

      {/* Elegant Category Index (Art Gallery Style) */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8 border-t border-primary/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-primary/50">Index</span>
              <h2 className="font-serif text-5xl font-light italic leading-tight text-primary">Curated By<br/>Subject</h2>
            </div>
            
            <div className="flex flex-col gap-6">
              {categories.slice(0, 4).map((cat: any, index: number) => (
                <Link 
                  key={cat.id} 
                  href={`/view-all/${cat.id}`}
                  className="group flex items-center justify-between border-b border-primary/10 pb-4 transition-all hover:border-primary"
                >
                  <div className="flex items-center gap-8">
                    <span className="font-serif text-lg italic text-primary/40 group-hover:text-primary transition-colors">0{index + 1}</span>
                    <h3 className="font-serif text-2xl font-medium text-primary/80 group-hover:text-primary transition-all group-hover:translate-x-2">{cat.name}</h3>
                  </div>
                  <ArrowRight className="size-5 text-primary/30 group-hover:text-primary transition-all group-hover:-rotate-45" />
                </Link>
              ))}
            </div>
          </div>

          {/* Decorative Visual for Index */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary/50 p-4">
            <div className="absolute inset-0 border border-primary/20 m-4" />
            <motion.img 
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 2 }}
              src={`https://picsum.photos/seed/elegant-index/800/1000`} 
              className="size-full object-cover grayscale opacity-90"
              alt="Index Visual"
            />
            <div className="absolute bottom-12 right-12 text-right">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white mb-2">Issue 01</p>
              <p className="font-serif text-white italic text-xl">The Winter Archive</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Product Sections */}
      <div className="space-y-2">
        {sectionList
          .filter(s => s.toLowerCase() !== "all products")
          .map((section, idx) => renderSection(section, idx))}
      </div>

      {/* Elegant Promo Banner */}
      {config?.promobanner?.enabled && (
        <section className="py-8">
          <PromoBanner />
        </section>
      )}

      {/* All Products — The Full Archive */}
      {(() => {
        const allProducts =
          (config as any)?.AllProducts ||
          (config as any)?.allProducts ||
          data?.otherProducts ||
          [];

        if (!allProducts.length) return null;

        return (
          <section className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
            <div className="mb-10 flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-primary/40 mb-4">Complete Series</span>
              <h2 className="font-serif text-4xl font-light text-primary">The Full Archive</h2>
            </div>
            <ProductGrid type="all-products" title="" subtitle="" products={allProducts} limit={12} layout="grid" viewAllLink="/view-all/all-products" showViewAllCard />
          </section>
        );
      })()}
    </div>
  );
}


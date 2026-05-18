"use client";

// ─── Theme-Aware Category Tiles (Desktop) ──────────────────────────────
// Reads categories from homepage snapshot. No API calls.

import { motion } from "framer-motion";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CategoryTiles() {
  const homepage = useHomepage();
  const config = useShopConfig();
  
  // Use categories from config (KV) first, then fallback to homepage snapshot
  const rawCategories = (config?.categories || homepage?.categories || []) as (string | any)[];
  
  // Normalize categories into a consistent object format
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") {
      return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    }
    return cat;
  });

  // Taking a few featured categories for the grid
  const featured = categories.slice(0, 2);

  if (featured.length === 0) return null;

  return (
    <div className="hidden lg:flex flex-col gap-6 h-full">
      {featured.map((cat, index: number) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
          className="group relative flex-1 overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl"
          style={{ borderRadius: "var(--theme-hero-radius, 2.5rem)" }}
        >
          <div
            className="absolute inset-0 z-10 opacity-80 group-hover:opacity-95 transition-opacity duration-500"
            style={{
              background: `linear-gradient(to top, var(--theme-hero-overlay), transparent, transparent)`,
            }}
          />

          <img
            src={`https://picsum.photos/seed/${cat.id}/600/400`}
            alt={cat.name}
            className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          />

          <div className="absolute bottom-8 left-8 z-20 transition-transform duration-500 group-hover:-translate-y-2">
            <span
              className="text-[9px] font-bold uppercase tracking-[0.3em] mb-3 block"
              style={{ color: "var(--theme-gold)" }}
            >
              Selection
            </span>
            <h3
              className="text-3xl font-bold text-white mb-5 tracking-tight"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              {cat.name}
            </h3>
            <Link
              href={`/view-all/${cat.id}`}
              className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white hover:text-black"
            >
              Shop Now <ArrowRight className="size-3" />
            </Link>
          </div>
        </motion.div>
      ))}

      {/* Special "All Categories" Tile */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="group relative h-32 overflow-hidden border border-border bg-card p-8 flex items-center justify-between hover:border-primary transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl"
        style={{ borderRadius: "var(--theme-hero-radius, 2.5rem)" }}
      >

        <Link href="/view-all/all-products">
          <div className="">
            <h3
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              Browse All
            </h3>
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-muted-foreground mt-1">
              The Complete Catalog
            </p>
          </div>
        </Link>

        <div className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
          <ArrowRight className="size-6" />
        </div>
      </motion.div>
    </div>
  );
}

"use client";

// ─── Theme-Aware Category Stories (Mobile) ─────────────────────────────
// Reads categories from homepage snapshot. No API calls.

import { motion } from "framer-motion";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";

export function CategoryStories() {
  const homepage = useHomepage();
  const config = useShopConfig();
  
  // Use categories from config (KV) first, then fallback to homepage snapshot
  const rawCategories = (config?.categories || homepage?.categories || []) as (string | { id: string; name: string; icon: string })[];
  
  // Normalize categories into a consistent object format
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") {
      return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    }
    return cat;
  });

  if (categories.length === 0) return null;

  return (
    <div className="mb-8 block lg:hidden">
      <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {categories.map((category, index: number) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center gap-2 shrink-0"
          >
            <div className="relative size-16 rounded-full border-2 border-accent p-0.5">
              <div className="size-full rounded-full bg-secondary overflow-hidden flex items-center justify-center text-2xl grayscale hover:grayscale-0 transition-all duration-300">
                {category.icon}
              </div>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-foreground/80">
              {category.name.split("'")[0]}
            </span>
          </motion.button>
        ))}
        {/* Special Story for Sale */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: categories.length * 0.1 }}
          className="flex flex-col items-center gap-2 shrink-0"
        >
          <div className="relative size-16 rounded-full border-2 border-primary p-0.5">
            <div className="size-full rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold italic">
              SALE
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
            Offers
          </span>
        </motion.button>
      </div>
    </div>
  );
}

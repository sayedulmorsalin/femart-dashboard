"use client";

import { motion } from "framer-motion";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Gem,
  Layers,
  Shirt,
  Flame,
  Zap,
  Flower2,
  Infinity,
  ShoppingBag
} from "lucide-react";

const iconMap: Record<string, any> = {
  saree: Layers,
  blouse: Sparkles,
  jewelry: Gem,
  beauty: Flower2,
  trending: Flame,
  exclusive: Zap,
  collection: ShoppingBag,
  all: Infinity,
  clothing: Shirt,
  default: ShoppingBag
};

function getIcon(name: string) {
  const lower = name.toLowerCase();
  for (const key in iconMap) {
    if (lower.includes(key)) return iconMap[key];
  }
  return iconMap.default;
}

export function CategoryIconNav() {
  const homepage = useHomepage();
  const config = useShopConfig();

  const rawCategories = (config?.categories || homepage?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") {
      return { id: cat.toLowerCase(), name: cat };
    }
    return cat;
  });

  if (categories.length === 0) return null;

  // Reusable Category Card Component
  const CategoryCard = ({ cat, index, delay = 0 }: { cat: any, index: number, delay?: number }) => {
    const Icon = getIcon(cat.name);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + index * 0.1, duration: 0.6 }}
      >
        <Link
          href={`/view-all/${cat.id}/`}
          className="group relative flex items-center justify-between p-5 rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 overflow-hidden"
        >
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="flex items-center gap-4 relative z-10">
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary/30 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <Icon className="size-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-primary uppercase">{cat.name}</h3>
              <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest mt-0.5">Explore</p>
            </div>
          </div>

          <div className="size-8 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 relative z-10">
            <ArrowRight className="size-4" />
          </div>
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Grid of Categories */}
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {categories.slice(0, 4).map((cat, index: number) => (
          <CategoryCard key={cat.id} cat={cat} index={index} />
        ))}
      </div>

      {/* Hero-Style "Explore All" Action */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-auto h-full min-h-[160px]"
      >
        <Link
          href="/view-all/all-products/"
          className="flex flex-col justify-between h-full p-8 rounded-[2rem] bg-primary text-primary-foreground shadow-2xl hover:scale-[1.02] transition-all duration-500 group relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="font-serif text-3xl font-bold italic tracking-tight mb-2 leading-none">The Full<br />Archive</h3>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">Curated 2024</p>
          </div>

          <div className="mt-8 flex items-center justify-between relative z-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Discover All</span>
            <div className="flex size-12 items-center justify-center rounded-full bg-white text-primary shadow-lg group-hover:scale-110 transition-transform">
              <ArrowRight className="size-6" />
            </div>
          </div>

          {/* Luxury Decorative Gradient */}
          <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-white/10 blur-3xl" />
        </Link>
      </motion.div>
    </div>
  );
}


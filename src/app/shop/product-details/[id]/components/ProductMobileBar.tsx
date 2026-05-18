"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductMobileBarProps {
  price: number;
  currency: string;
  stock: number;
  onAddToCart: () => void;
  theme: "basic" | "premium" | "elegant";
}

export function ProductMobileBar({ price, currency, stock, onAddToCart, theme }: ProductMobileBarProps) {
  const isOutOfStock = stock === 0;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.8 }}
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 border-t lg:hidden",
        theme === "basic" && "border-[var(--border)]/50 bg-white/80 backdrop-blur-2xl",
        theme === "premium" && "border-[var(--theme-gold)]/20 bg-[var(--foreground)]/95 backdrop-blur-2xl",
        theme === "elegant" && "border-[var(--border)]/30 bg-[var(--background)]/90 backdrop-blur-2xl"
      )}
    >
      <div className="flex items-center gap-4 px-5 py-4 pb-8">
        {/* Price */}
        <div className="flex-1">
          <p className={cn(
            "text-[9px] font-bold uppercase tracking-widest",
            theme === "basic" && "text-[var(--muted-foreground)]",
            theme === "premium" && "text-[var(--theme-gold)]/60",
            theme === "elegant" && "text-[var(--muted-foreground)]"
          )}>
            Price
          </p>
          <p className={cn(
            "text-lg font-bold",
            theme === "basic" && "text-[var(--foreground)]",
            theme === "premium" && "text-white",
            theme === "elegant" && "text-[var(--foreground)]"
          )}>
            {currency}{price.toLocaleString()}
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={onAddToCart}
          disabled={isOutOfStock}
          className={cn(
            "flex h-14 flex-[2] items-center justify-center gap-2 transition-all duration-300 active:scale-[0.97]",
            isOutOfStock && "cursor-not-allowed opacity-50",
            theme === "basic" && "rounded-full bg-[var(--primary)] text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--primary-foreground)] shadow-lg",
            theme === "premium" && "rounded-md bg-[var(--theme-gold)] text-[10px] font-bold uppercase tracking-[0.25em] text-white shadow-xl",
            theme === "elegant" && "rounded-none border border-white/20 bg-[var(--foreground)] text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--background)]"
          )}
        >
          <ShoppingCart className="size-4" />
          <span>{isOutOfStock ? "Sold Out" : "Add to Bag"}</span>
        </button>
      </div>
    </motion.div>
  );
}

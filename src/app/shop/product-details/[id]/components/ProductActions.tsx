"use client";

import { useState } from "react";
import { ShoppingCart, Check, MessageCircle, Share2, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductActionsProps {
  colors: string[];
  sizes?: string[];
  stock: number;
  onAddToCart: (color: string | null, size: string | null, qty: number) => void;
  onWhatsApp: () => void;
  onShare: () => void;
  theme: "basic" | "premium" | "elegant";
}

const COLOR_MAP: Record<string, string> = {
  red: "#DC2626", Red: "#DC2626", blue: "#2563EB", Blue: "#2563EB",
  green: "#16A34A", Green: "#16A34A", black: "#1A1A1A", Black: "#1A1A1A",
  white: "#F8F8F8", White: "#F8F8F8", pink: "#EC4899", Pink: "#EC4899",
  purple: "#9333EA", Purple: "#9333EA", yellow: "#EAB308", Yellow: "#EAB308",
  orange: "#F97316", Orange: "#F97316", navy: "#1E3A5F", Navy: "#1E3A5F",
  beige: "#D4B896", Beige: "#D4B896", brown: "#8B4513", Brown: "#8B4513",
  grey: "#9CA3AF", Grey: "#9CA3AF", gray: "#9CA3AF", Gray: "#9CA3AF",
  maroon: "#800000", Maroon: "#800000", teal: "#0D9488", Teal: "#0D9488",
  cream: "#FFFDD0", Cream: "#FFFDD0", coral: "#FF6B6B", Coral: "#FF6B6B",
};

function getColorHex(name: string): string {
  return COLOR_MAP[name] || "#9CA3AF";
}
function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 186;
}

export function ProductActions({ colors: initialColors, sizes, stock, onAddToCart, onWhatsApp, onShare, theme }: ProductActionsProps) {
  // Fallback colors if none are provided in data
  const colors = (initialColors && initialColors.length > 0) 
    ? initialColors 
    : ["Black", "White", "Maroon", "Navy", "Teal"];

  const [selectedColor, setSelectedColor] = useState<string>(colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(sizes?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const isOutOfStock = stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    onAddToCart(selectedColor, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      {/* Color Selector Removed as per request */}

      {/* Size Selector */}
      {sizes && sizes.length > 0 && (
        <div className="space-y-3">
          <span className={cn(
            theme === "basic" && "text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]",
            theme === "premium" && "text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--muted-foreground)]",
            theme === "elegant" && "text-xs italic text-[var(--muted-foreground)]"
          )}>Size</span>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const sel = selectedSize === size;
              return (
                <button key={size} onClick={() => setSelectedSize(size)}
                  className={cn("relative flex items-center justify-center transition-all duration-300",
                    theme === "basic" && cn("h-11 min-w-[48px] rounded-xl border px-4 text-xs font-bold", sel ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-md" : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] hover:bg-[var(--primary)]/5"),
                    theme === "premium" && cn("h-12 min-w-[52px] rounded-md border px-5 text-xs font-bold uppercase tracking-wider", sel ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-white shadow-lg" : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--theme-gold)]"),
                    theme === "elegant" && cn("h-10 min-w-[44px] px-4 text-xs font-medium tracking-wide", sel ? "border-b-2 border-[var(--foreground)] text-[var(--foreground)]" : "border-b border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"),
                  )}>{size}</button>
              );
            })}
          </div>
        </div>
      )}

      {/* Clear & Professional Action Hub */}
      <div className="flex flex-col gap-8 pt-8 border-t border-[var(--border)]/10">
        
        {/* Row 1: Quantity & Add to Bag */}
        <div className="flex items-center gap-4">
          <div className="flex h-14 items-center border border-[var(--border)] px-4 bg-[var(--foreground)]/[0.02]">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:opacity-60"><Minus className="size-3" /></button>
            <span className="w-10 text-center font-bold">{quantity}</span>
            <button onClick={() => setQuantity(Math.min(stock || 99, quantity + 1))} className="p-2 hover:opacity-60"><Plus className="size-3" /></button>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              "group relative flex-1 h-14 flex items-center justify-center gap-3 overflow-hidden transition-all duration-500",
              isOutOfStock && "opacity-40 grayscale",
              theme === "premium" && "bg-[var(--foreground)] text-white hover:bg-[var(--theme-gold)]",
              theme === "elegant" && "border border-[var(--foreground)] bg-transparent text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white",
              theme === "basic" && "rounded-none bg-[var(--primary)] text-white"
            )}
          >
            <ShoppingCart className="size-4" strokeWidth={1.5} />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]">{isOutOfStock ? "Sold Out" : "Add to Shopping Bag"}</span>
          </button>
        </div>

        {/* Row 2: WhatsApp & Share (Colorful) */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onWhatsApp}
            className={cn(
              "group flex h-14 items-center justify-center gap-3 transition-all duration-500 rounded-none shadow-lg hover:shadow-[#25D366]/20",
              "bg-[#25D366] text-white hover:bg-[#20bd5a]"
            )}
          >
            <MessageCircle className="size-4" fill="white" />
            <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</span>
          </button>

          <button
            onClick={onShare}
            className={cn(
              "group flex h-14 items-center justify-center gap-3 transition-all duration-500 rounded-none shadow-lg hover:shadow-indigo-500/20",
              "bg-gradient-to-br from-indigo-600 to-violet-700 text-white hover:scale-[1.02]"
            )}
          >
            <Share2 className="size-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Share</span>
          </button>
        </div>

      </div>
    </motion.div>
  );
}

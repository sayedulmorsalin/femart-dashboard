"use client";

import { Star, StarHalf, ShieldCheck, Package } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductInfoProps {
  title: string;
  description: string;
  price: number;
  discountPrice: number;
  rating: number;
  reviewCount: number;
  stock: number;
  category: string;
  badge?: string;
  currency: string;
  theme: "basic" | "premium" | "elegant";
}

function StarRating({ rating, reviewCount, theme }: { rating: number; reviewCount: number; theme: string }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  if (theme === "elegant") {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-[var(--foreground)]">{rating.toFixed(1)}</span>
        <span className="text-xs text-[var(--muted-foreground)]">/</span>
        <span className="text-xs text-[var(--muted-foreground)]">5</span>
        <span className="mx-1 text-[var(--border)]">·</span>
        <span className="text-xs text-[var(--muted-foreground)]">{reviewCount} reviews</span>
      </div>
    );
  }

  const starColor = theme === "premium" ? "var(--theme-gold)" : "var(--primary)";

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} className="size-4" fill={starColor} color={starColor} />
        ))}
        {hasHalf && <StarHalf className="size-4" fill={starColor} color={starColor} />}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star key={`empty-${i}`} className="size-4" color={starColor} style={{ opacity: 0.2 }} />
        ))}
      </div>
      <span className={cn(
        "text-xs",
        theme === "premium" ? "text-[var(--theme-gold)]/80" : "text-[var(--muted-foreground)]"
      )}>
        ({reviewCount})
      </span>
    </div>
  );
}

function StockIndicator({ stock, theme }: { stock: number; theme: string }) {
  if (theme === "elegant") {
    if (stock === 0) return <span className="text-xs italic text-[var(--destructive)]">Currently unavailable</span>;
    if (stock <= 10) return <span className="text-xs italic text-[var(--muted-foreground)]">Only {stock} remain</span>;
    return <span className="text-xs italic text-[var(--muted-foreground)]">Available</span>;
  }

  if (theme === "premium") {
    const percentage = Math.min((stock / 50) * 100, 100);
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
            Availability
          </span>
          <span className={cn(
            "text-[9px] font-bold uppercase tracking-[0.15em]",
            stock === 0 ? "text-[var(--destructive)]" : stock <= 10 ? "text-[var(--theme-gold)]" : "text-[var(--muted-foreground)]"
          )}>
            {stock === 0 ? "Sold Out" : stock <= 10 ? `Only ${stock} Left` : "In Stock"}
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            className={cn(
              "h-full rounded-full",
              stock === 0 ? "bg-[var(--destructive)]" : "bg-[var(--theme-gold)]"
            )}
          />
        </div>
      </div>
    );
  }

  // Basic
  return (
    <div className="flex items-center gap-2">
      <div className={cn(
        "size-2 rounded-full",
        stock === 0 ? "bg-[var(--destructive)]" : stock <= 10 ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
      )} />
      <span className="text-xs text-[var(--muted-foreground)]">
        {stock === 0 ? "Out of Stock" : stock <= 10 ? `Low Stock — ${stock} left` : "In Stock"}
      </span>
    </div>
  );
}

export function ProductInfo({
  title,
  description,
  price,
  discountPrice,
  rating,
  reviewCount,
  stock,
  category,
  badge,
  currency,
  theme,
}: ProductInfoProps) {
  const discount = Math.round(((price - discountPrice) / price) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      {/* Category & Badge */}
      <div className="flex items-center justify-between">
        <div className={cn(
          "flex items-center gap-4",
          theme === "basic" && "text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--primary)]/60",
          theme === "premium" && "text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--theme-gold)]",
          theme === "elegant" && "text-[12px] italic tracking-wide text-[var(--muted-foreground)]"
        )}>
          {theme === "premium" && <div className="h-px w-8 bg-[var(--theme-gold)]/40" />}
          {category}
        </div>
        
        {badge && (
          <span className={cn(
            "px-3 py-1 text-[9px] font-bold uppercase tracking-widest",
            theme === "premium" ? "bg-[var(--theme-gold)] text-white" : "bg-[var(--foreground)] text-[var(--background)]"
          )}>
            {badge}
          </span>
        )}
      </div>

      {/* Title Block */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className={cn(
            "leading-[1.1] transition-all",
            theme === "basic" && "text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl",
            theme === "premium" && "text-5xl font-bold tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl",
            theme === "elegant" && "font-serif text-4xl font-light italic tracking-tight text-[var(--foreground)] sm:text-5xl"
          )} style={{ fontFamily: "var(--theme-heading-font)" }}>
            {title}
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <StarRating rating={rating} reviewCount={reviewCount} theme={theme} />
          <div className="h-4 w-px bg-[var(--border)]/30" />
          <div className={cn(
            "text-[10px] font-bold uppercase tracking-[0.2em] opacity-40",
            theme === "premium" && "text-[var(--theme-gold)] opacity-100"
          )}>
            SKU: {Math.random().toString(36).substring(7).toUpperCase()}
          </div>
        </div>
      </div>

      {/* Price & Discount */}
      <div className="space-y-2">
        <div className="flex items-baseline gap-4">
          <span className={cn(
            "font-bold tabular-nums tracking-tight",
            theme === "basic" && "text-3xl text-[var(--primary)]",
            theme === "premium" && "text-4xl text-[var(--foreground)]",
            theme === "elegant" && "text-3xl text-[var(--foreground)]"
          )}>
            {currency}{discountPrice.toLocaleString()}
          </span>

          {discount > 0 && (
            <span className={cn(
              "line-through decoration-1 opacity-30",
              theme === "basic" && "text-lg text-[var(--muted-foreground)]",
              theme === "premium" && "text-xl text-[var(--muted-foreground)]",
              theme === "elegant" && "text-lg text-[var(--muted-foreground)]"
            )}>
              {currency}{price.toLocaleString()}
            </span>
          )}
        </div>
        
        {discount > 0 && (
          <div className="flex items-center gap-3">
             <div className={cn(
              "h-px w-6",
              theme === "premium" ? "bg-[var(--theme-gold)]" : "bg-[var(--primary)]"
            )} />
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-[0.2em]",
              theme === "premium" ? "text-[var(--theme-gold)]" : "text-[var(--primary)]"
            )}>
              {theme === "elegant" ? `Save ${discount}% on this piece` : `Exclusive ${discount}% Savings`}
            </span>
          </div>
        )}
      </div>

      {/* Professional E-commerce Info Bar */}
      <div className="grid grid-cols-2 gap-4 py-8 border-y border-[var(--border)]/10">
        <div className="flex items-center gap-4 group">
          <div className={cn(
            "flex size-10 items-center justify-center rounded-full transition-all duration-500 group-hover:scale-110",
            stock === 0 ? "bg-red-50 text-red-500" : stock <= 10 ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
          )}>
             <Package className="size-4" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
             <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-foreground)]/60">Availability</span>
             <span className={cn(
               "text-xs font-bold",
               stock === 0 ? "text-red-500" : stock <= 10 ? "text-amber-600 animate-pulse" : "text-emerald-600"
             )}>
                {stock === 0 ? "Sold Out" : stock <= 10 ? `Only ${stock} Left` : "Ready to Ship"}
             </span>
          </div>
        </div>

        <div className="flex items-center gap-4 group">
          <div className="flex size-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-all duration-500 group-hover:scale-110">
             <ShieldCheck className="size-4" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
             <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-foreground)]/60">Authenticity</span>
             <span className="text-xs font-bold text-indigo-600 italic font-serif">Certified Original</span>
          </div>
        </div>
      </div>

      {/* Minimalist Divider */}
      {theme !== "elegant" && (
        <div className={cn(
          "h-px w-full",
          theme === "premium" && "bg-gradient-to-r from-transparent via-[var(--theme-gold)]/20 to-transparent"
        )} />
      )}
    </motion.div>
  );
}

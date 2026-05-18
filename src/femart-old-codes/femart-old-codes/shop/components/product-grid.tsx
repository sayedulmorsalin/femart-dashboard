"use client";

// ─── Snapshot-Based Product Grid ───────────────────────────────────────
// Renders product sections from the homepage snapshot.
// NO API calls — all data comes from the bootstrap context.
// Supports both "scroll" (horizontal) and "grid" layouts.

import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { Skeleton } from "@/components/ui/skeleton";
import type { SnapshotProduct } from "@/lib/shop/types";

type ProductSectionType = "featured" | "new-arrivals" | "hot-deals" | "all-products";

interface ProductGridProps {
  type: ProductSectionType;
  title: string;
  subtitle: string;
  products: SnapshotProduct[];
  limit?: number;
  viewAllLink?: string;
  showViewAllCard?: boolean;
  layout?: "grid" | "scroll";
  isLoading?: boolean;
}

export function ProductGrid({
  type,
  title,
  subtitle,
  products,
  limit,
  viewAllLink,
  showViewAllCard = false,
  layout = "grid",
  isLoading = false,
}: ProductGridProps) {
  const { components } = useActiveTheme();
  const { ProductCard } = components;

  const displayedProducts = limit ? products.slice(0, limit) : products;
  const scrollCardClass =
    "w-[calc((100%_-_0.75rem)/2)] shrink-0 sm:w-[calc((100%_-_2.25rem)/4)] xl:w-[calc((100%_-_3.75rem)/6)]";

  return (
    <section className="relative">
      <div className="mb-6 flex items-end justify-between px-2 sm:px-0">
        <div>
          <div className="flex items-center gap-2">
            <h2
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              {title}
            </h2>
            {type === "hot-deals" && (
              <Flame className="size-5 animate-pulse fill-accent text-accent" />
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {subtitle}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {viewAllLink && !showViewAllCard && (
            <Link
              href={viewAllLink}
              className="group flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary transition-all hover:opacity-70"
            >
              View All
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>

      {isLoading ? (
        <div
          className={
            layout === "scroll"
              ? "scrollbar-hide flex gap-3 overflow-x-auto px-2 pb-4 sm:px-0"
              : "grid grid-cols-2 gap-4 px-2 sm:grid-cols-2 sm:px-0 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
          }
        >
          {Array.from({ length: limit || 5 }).map((_, i: number) => (
            <div
              key={i}
              className={
                layout === "scroll"
                  ? `${scrollCardClass} overflow-hidden rounded-lg border border-border bg-card`
                  : "overflow-hidden rounded-lg border border-border bg-card"
              }
            >
              <Skeleton className="aspect-square w-full" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className={
            layout === "scroll"
              ? "scrollbar-hide flex gap-3 overflow-x-auto px-2 pb-4 sm:px-0"
              : "grid grid-cols-2 gap-4 px-2 sm:grid-cols-2 sm:px-0 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
          }
          style={
            layout === "scroll"
              ? { scrollbarWidth: "none", msOverflowStyle: "none" }
              : {}
          }
        >
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className={layout === "scroll" ? scrollCardClass : ""}
            >
              <ProductCard product={product} />
            </div>
          ))}
          {showViewAllCard && viewAllLink && (
            <Link
              href={viewAllLink}
              className="group flex min-h-full flex-col items-center justify-center rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-primary/20 hover:bg-secondary/50"
            >
              <span className="mb-4 flex size-12 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-foreground">
                View All
              </span>
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

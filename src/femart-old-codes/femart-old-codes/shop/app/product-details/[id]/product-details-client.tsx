"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useProductById } from "@/hooks/use-products";
import { useCartStore } from "@/store/cart-store";
import { useTheme } from "@/lib/theme/theme-context";
import { useShopConfig } from "@/lib/shop/shop-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ChevronRight, Package, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { useGalleryState, GalleryThumbnails, GalleryMain, GalleryMobile } from "./components/ProductGallery";
import { ProductInfo } from "./components/ProductInfo";
import { ProductActions } from "./components/ProductActions";
import { ProductTabs } from "./components/ProductTabs";
import { QualityPromise } from "./components/QualityPromise";

interface ProductDetailsClientProps {
  productId: string;
}

export default function ProductDetailsClient({ productId }: ProductDetailsClientProps) {
  const router = useRouter();
  const { data: product, isLoading, error } = useProductById(productId);
  const addItem = useCartStore((s) => s.addItem);
  const { themeName } = useTheme();
  const config = useShopConfig();

  const [copied, setCopied] = useState(false);
  const galleryState = useGalleryState(product?.images || []);

  const isPremium = themeName === "premium";
  const isElegant = themeName === "elegant";
  const themeType = isPremium ? "premium" : isElegant ? "elegant" : "basic";

  const currency = config?.currency === "USD" ? "$" : "৳";

  const handleAddToCart = (color: string | null, size: string | null, qty: number) => {
    if (!product) return;
    for (let i = 0; i < qty; i++) {
      addItem(product, color || product.colors?.[0] || "");
    }
  };

  const handleWhatsApp = () => {
    if (!product) return;
    const message = encodeURIComponent(
      `Hi, I'm interested in "${product.title}" (${window.location.href}). Price: ${currency}${product.discountPrice}`
    );
    window.open(`https://wa.me/${config?.whatsapp}?text=${message}`, "_blank");
  };

  const handleShare = async () => {
    if (!product) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // ── Loading State ──
  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Skeleton className={cn(
            "aspect-[4/5] w-full",
            themeType === "basic" ? "rounded-2xl" : themeType === "premium" ? "rounded-lg" : "rounded-none"
          )} />
          <div className="space-y-10">
            <div className="space-y-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-8 w-1/3" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-20" />
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="size-9 rounded-full" />
                ))}
              </div>
            </div>
            <Skeleton className="h-14 w-full rounded-full" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  // ── Error / Not Found ──
  if (error || !product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-primary/5 blur-2xl" />
          <Package className="relative size-24 text-muted-foreground/20" />
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-medium tracking-tight text-foreground">
            Product Not Found
          </h1>
          <p className="max-w-md text-sm text-muted-foreground">
            The item you&apos;re looking for might have been reserved or moved to a different collection.
          </p>
        </div>
        <Button
          onClick={() => router.push("/")}
          className="h-14 rounded-full bg-primary px-10 text-[10px] font-bold uppercase tracking-[0.3em] text-primary-foreground shadow-xl transition-all hover:scale-105"
        >
          Explore Collection
        </Button>
      </div>
    );
  }

  // ── Main Product Page ──
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={cn(
        "min-h-screen transition-colors duration-1000 relative overflow-hidden",
        isPremium ? "bg-[var(--background)]" : "bg-[var(--background)]"
      )}
    >
      {/* Subtle Grain Overlay for Premium Feel */}
      {isPremium && (
        <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.03] mix-blend-overlay"
          style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }} />
      )}

      <div className="mx-auto max-w-[1440px] px-6 py-8 sm:px-10 lg:px-16 lg:py-16">

        {/* ── Minimalist Breadcrumb (Desktop Only) ── */}
        <div className="mb-12 hidden lg:flex items-center justify-between">
          <nav className={cn(
            "flex items-center gap-3",
            themeType === "basic" && "text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]/40",
            themeType === "premium" && "text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--muted-foreground)]/30",
            themeType === "elegant" && "text-[10px] italic tracking-widest text-[var(--muted-foreground)]/40"
          )}>
            <Link href="/" className="transition-all hover:text-[var(--primary)] hover:tracking-[0.6em]">
              {config?.shopName || "Home"}
            </Link>
            <div className="size-1 rounded-full bg-[var(--border)]/30" />
            <Link href="/view-all/all-products" className="transition-all hover:text-[var(--primary)] hover:tracking-[0.6em]">
              {themeType === "elegant" ? "Collection" : "Products"}
            </Link>
            <div className="size-1 rounded-full bg-[var(--border)]/30" />
            <span className="text-[var(--foreground)]/60">{product.title}</span>
          </nav>

          <button
            onClick={() => router.back()}
            className={cn(
              "group flex items-center gap-4 transition-all",
              themeType === "basic" && "text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)] hover:text-[var(--primary)]",
              themeType === "premium" && "text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--muted-foreground)] hover:text-[var(--theme-gold)]",
              themeType === "elegant" && "text-xs italic text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            <div className="h-px w-8 bg-[var(--border)]/40 transition-all group-hover:w-12 group-hover:bg-[var(--foreground)]" />
            {themeType === "elegant" ? "Back" : "Return"}
          </button>
        </div>

        {/* ── Mobile Gallery (all themes) ── */}
        <GalleryMobile
          images={product.images}
          title={product.title}
          badge={product.badge}
          state={galleryState}
          theme={themeType}
        />

        {/* ── Mobile: Info & Actions ── */}
        <div className="mt-12 space-y-10 lg:hidden">
          <ProductInfo
            title={product.title}
            description={product.description}
            price={product.price}
            discountPrice={product.discountPrice}
            rating={product.rating}
            reviewCount={product.reviewCount}
            stock={product.stock}
            category={product.category}
            badge={product.badge}
            currency={currency}
            theme={themeType}
          />

          <ProductActions
            colors={product.colors}
            sizes={product.sizes}
            stock={product.stock}
            onAddToCart={handleAddToCart}
            onWhatsApp={handleWhatsApp}
            onShare={handleShare}
            theme={themeType}
          />
        </div>

        {/* ── Desktop: Intimate Balanced Grid ── */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-20">

          {/* Column 1: Left Spacer */}
          <div className="lg:col-span-1" />

          {/* Column 2-6: Gallery (Reduced size) */}
          <div className="lg:col-span-5 flex gap-8 items-stretch">
            {/* Sidebar Thumbnails */}
            <div className="w-20 flex-shrink-0">
              <GalleryThumbnails
                images={product.images}
                state={galleryState}
                theme={themeType}
              />
            </div>

            {/* Main Image Stage */}
            <div className="flex-1">
              <GalleryMain
                images={product.images}
                title={product.title}
                badge={product.badge}
                state={galleryState}
                theme={themeType}
              />
            </div>
          </div>

          {/* Column 7-11: Product Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className={cn(
              "space-y-12",
              themeType === "premium" && "space-y-16",
              themeType === "elegant" && "space-y-16"
            )}>
              <ProductInfo
                title={product.title}
                description={product.description}
                price={product.price}
                discountPrice={product.discountPrice}
                rating={product.rating}
                reviewCount={product.reviewCount}
                stock={product.stock}
                category={product.category}
                badge={product.badge}
                currency={currency}
                theme={themeType}
              />
            </div>
          </div>

          {/* Column 12: Right Spacer */}
          <div className="lg:col-span-1" />
        </div>

        {/* ── Desktop: Centered Actions & Detailed Tabs ── */}
        <div className="mt-10 flex flex-col items-center lg:mt-20">
          <div className="w-full max-w-xl space-y-24">
            {/* Actions Section */}
            <div className="hidden lg:block">
              <ProductActions
                colors={product.colors}
                sizes={product.sizes}
                stock={product.stock}
                onAddToCart={handleAddToCart}
                onWhatsApp={handleWhatsApp}
                onShare={handleShare}
                theme={themeType}
              />
            </div>

            {/* Tabs Section */}
            <ProductTabs
              description={product.description}
              currency={currency}
              theme={themeType}
            />
          </div>
        </div>

      </div>
    </motion.div>
  );
}

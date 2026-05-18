"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingCart, Eye, MessageCircle } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart-store";
import { useTheme } from "@/lib/theme/theme-context";
import { useShopConfig } from "@/lib/shop/shop-context";
import { getMediaUrl } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

const PRODUCT_CARD_SELECT_EVENT = "femart:product-card-select";

export function ProductCard({ product }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { theme, themeName } = useTheme();
  const config = useShopConfig();

  const cardConfig = theme.components.productCard;
  const whatsapp = config?.whatsapp || "";

  const discount = Math.round(
    ((product.price - product.discountPrice) / product.price) * 100
  );

  const isTouchDevice = () =>
    typeof window !== "undefined" && 
    (window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0);

  useEffect(() => {
    const handleSelect = (event: Event) => {
      const selectedProductId = (event as CustomEvent<string>).detail;
      if (selectedProductId !== product.id) {
        setShowActions(false);
      }
    };

    window.addEventListener(PRODUCT_CARD_SELECT_EVENT, handleSelect);
    return () =>
      window.removeEventListener(PRODUCT_CARD_SELECT_EVENT, handleSelect);
  }, [product.id]);

  const selectCard = () => {
    window.dispatchEvent(
      new CustomEvent(PRODUCT_CARD_SELECT_EVENT, { detail: product.id })
    );
    setShowActions(true);
  };

  // ── Hover Effect Classes ──
  const hoverEffects = {
    scale: "transition-transform duration-700 group-hover:scale-105",
    lift: "transition-all duration-500 group-hover:scale-[1.02]",
    fade: "transition-opacity duration-700 group-hover:opacity-90",
  };

  // ── Card Border Style ──
  const cardBorderStyles = {
    basic: "rounded-2xl border border-border/40 shadow-sm sm:shadow-md hover:shadow-xl",
    premium: "rounded-lg border border-border/30 shadow-md hover:shadow-2xl",
    elegant: "rounded-sm border border-border/20 shadow-sm hover:shadow-lg",
  };

  const productUrl = `/product-details/${product.id}/`;

  const handleCardClick = (e: React.MouseEvent) => {
    // If it's a touch device and actions aren't shown, 
    // prevent the Link from navigating and reveal actions instead.
    if (isTouchDevice() && !showActions) {
      e.preventDefault();
      selectCard();
    }
  };

  return (
    <Link
      href={productUrl}
      onClick={handleCardClick}
      className={`group relative flex flex-col overflow-hidden bg-card transition-all duration-300 ${cardBorderStyles[themeName]} ${showActions ? "border-primary/20" : ""
        }`}
    >
      {/* Badge */}
      {cardConfig.showBadge && product.badge && (
        <div
          className="absolute left-3 top-3 z-30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest"
          style={{
            backgroundColor: themeName === "premium" ? "var(--theme-gold)" : "var(--primary)",
            color: "var(--primary-foreground)",
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Image Container */}
      <div className="relative">
        <div
          className="relative block cursor-pointer overflow-hidden bg-secondary/30"
          style={{ aspectRatio: cardConfig.imageAspect }}
        >
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-secondary" />
          )}
          <img
            src={getMediaUrl(product.images[0])}
            alt={product.title}
            className={`size-full object-cover ${hoverEffects[cardConfig.hoverEffect]} ${imageLoaded ? "opacity-100" : "opacity-0"
              }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Glass Overlay on Hover */}
          <div
            className={`absolute inset-0 z-10 flex items-center justify-center bg-black/5 opacity-0 backdrop-blur-[4px] transition-all duration-500 lg:group-hover:opacity-100 ${showActions ? "opacity-100" : ""
              }`}
          >
            <div className="flex size-11 items-center justify-center rounded-full bg-background/80 text-primary shadow-sm backdrop-blur-md transition-transform duration-500 scale-90 group-hover:scale-100">
              <Eye className="size-4" />
            </div>
          </div>
        </div>

        {/* Add Button */}
        {cardConfig.actionStyle !== "underline" && (
          <div
            className={`absolute bottom-0 right-0 z-20 translate-y-1/2 transition-all duration-500 ${showActions ? "pointer-events-auto" : "pointer-events-none lg:group-hover:pointer-events-auto"
              }`}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem(product, product.colors?.[0] || "");
                setShowActions(false);
              }}
              className={`flex h-12 w-14 items-center justify-center rounded-l-full shadow-2xl transition-all duration-500 hover:w-16 active:scale-95 lg:opacity-0 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 ${showActions ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                }`}
              style={{
                backgroundColor: themeName === "premium" ? "var(--theme-gold)" : "var(--primary)",
                color: "var(--primary-foreground)",
              }}
              title="Add to Bag"
            >
              <ShoppingCart className="mx-4 size-5" />
            </button>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 line-clamp-1 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
          {product.title}
        </h3>

        <div className="flex-1" />

        {/* Price Section */}
        <div className="flex items-center gap-4">
          <span
            className="text-lg font-bold"
            style={{ color: themeName === "premium" ? "var(--theme-gold)" : "var(--primary)" }}
          >
            {config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.discountPrice.toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="text-xs text-muted-foreground/30 line-through decoration-muted-foreground/50">
              {config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Footer */}
        <div className="-mx-5 -mb-5 mt-5 overflow-hidden">
          <div className="relative h-12">
            {/* Default Label */}
            <div
              className={`absolute inset-0 flex items-center justify-center px-5 transition-opacity duration-500 lg:group-hover:opacity-0 ${showActions ? "opacity-0" : "opacity-100"
                }`}
            >
              {cardConfig.actionStyle === "underline" ? (
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground border-b border-muted-foreground/20 pb-0.5">
                  View Details
                </span>
              ) : discount > 0 ? (
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent-foreground/70">
                  Curated <span className="text-foreground">Save {discount}%</span>
                </span>
              ) : (
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary/60">
                  {config?.shopName || "Femart Boutique"}
                </span>
              )}
            </div>

            {/* Inquiry Button */}
            <div
              className={`absolute inset-0 opacity-0 transition-opacity duration-500 lg:group-hover:opacity-100 ${showActions ? "opacity-100 pointer-events-auto" : "pointer-events-none lg:group-hover:pointer-events-auto"
                }`}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const message = encodeURIComponent(
                    `Hi, I'm interested in "${product.title}" (${window.location.origin}${productUrl})`
                  );
                  window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank");
                }}
                className="flex size-full items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] transition-colors"
                style={{
                  backgroundColor: themeName === "premium"
                    ? "var(--theme-gold)"
                    : themeName === "elegant"
                      ? "var(--foreground)"
                      : "var(--primary)",
                  color: "var(--primary-foreground)",
                  opacity: 0.85,
                }}
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

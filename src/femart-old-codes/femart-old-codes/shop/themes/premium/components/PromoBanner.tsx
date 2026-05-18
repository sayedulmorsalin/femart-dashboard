"use client";

import { useShopConfig } from "@/lib/shop/shop-context";
import type { ThemedPromoBannerProps } from "@/themes/types";

export function PremiumPromoBanner({}: ThemedPromoBannerProps) {
  const config = useShopConfig();
  const banner = config?.promobanner;

  if (!banner || !banner.enabled) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-6">
      <div className="grid overflow-hidden md:grid-cols-[1fr_320px] border-0 bg-[var(--theme-footer-bg)] text-[var(--theme-footer-text)] shadow-2xl">
        <div className="p-8 sm:p-12 lg:p-16">
          <span className="mb-4 inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-[var(--theme-gold)]/20 text-[var(--theme-gold)]">
            Special Offer
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl text-white" style={{ fontFamily: "var(--theme-heading-font)" }}>
            {banner.text || "Get 20% Off Your First Order"}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--theme-footer-text)]/60 sm:text-base">
            {banner.subtext || "Sign up for our newsletter and receive an exclusive discount code. Experience the pinnacle of fashion and elegance."}
          </p>
          <div className="mt-8">
            <a 
              href={banner.buttonLink || "#"}
              className="inline-block px-8 py-3 text-sm font-medium transition-all bg-[var(--theme-gold)] text-white hover:brightness-110"
            >
              Join the Club
            </a>
          </div>
        </div>
        <div className="hidden border-l border-[var(--theme-gold)]/10 p-12 md:flex md:flex-col md:justify-center bg-[var(--theme-gold)]/10">
          <div className="text-6xl font-bold text-[var(--theme-gold)]" style={{ fontFamily: "var(--theme-heading-font)" }}>10%</div>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-white">First order discount</p>
          <p className="mt-4 text-xs leading-relaxed text-[var(--theme-footer-text)]/60">Valid for new subscribers on selected items.</p>
        </div>
      </div>
    </section>
  );
}

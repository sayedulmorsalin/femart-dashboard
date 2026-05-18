"use client";

import { useShopConfig } from "@/lib/shop/shop-context";
import type { ThemedPromoBannerProps } from "@/themes/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ElegantPromoBanner({}: ThemedPromoBannerProps) {
  const config = useShopConfig();
  const banner = config?.promobanner;

  if (!banner || !banner.enabled) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-6">
      <div className="flex flex-col items-center text-center py-20 px-8 border-t border-b border-primary/10 bg-secondary/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        
        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/40 mb-6">The Collective</span>
        <h2 className="text-4xl md:text-5xl font-serif italic mb-8 text-primary leading-tight">
          {banner.text || "Join the Inner Circle"}
        </h2>
        <p className="max-w-xl text-sm text-primary/60 font-light leading-relaxed mb-12 italic">
          {banner.subtext || "Subscribe to receive private invitations to our seasonal unveils and bespoke collection previews."}
        </p>

        {banner.buttonLink ? (
          <Link 
            href={banner.buttonLink}
            className="group flex items-center gap-6 border border-primary/20 px-10 py-4 text-[10px] font-bold uppercase tracking-[0.4em] text-primary transition-all hover:bg-primary hover:text-white"
          >
            Explore the Series
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-2" />
          </Link>
        ) : (
          <div className="w-full max-w-sm flex border-b border-primary/20 pb-2 transition-all focus-within:border-primary">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-transparent text-xs outline-none placeholder:text-primary/20 placeholder:italic tracking-widest uppercase"
            />
            <button className="text-[10px] font-bold uppercase tracking-widest px-6 text-primary/70 hover:text-primary transition-colors">Join</button>
          </div>
        )}

        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>
    </section>
  );
}

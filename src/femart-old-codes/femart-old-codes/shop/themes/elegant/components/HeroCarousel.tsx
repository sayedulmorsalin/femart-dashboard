"use client";

// ─── Elegant HeroCarousel ──────────────────────────────────────────────
// Minimalist, centered, editorial feel. 
// Uses a split-reveal animation and refined serif typography.

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";
import type { HeroBanner } from "@/lib/shop/types";
import type { ThemedHeroCarouselProps } from "@/themes/types";
import { getMediaUrl } from "@/lib/utils";

export function ElegantHeroCarousel({}: ThemedHeroCarouselProps) {
  const homepage = useHomepage();
  const config = useShopConfig();
  const { theme } = useTheme();
  const [current, setCurrent] = useState(0);

  // 1. Prioritize carousel from config (KV)
  // 2. Fallback to homepage snapshot (D1/Mock)
  const rawSlides: HeroBanner[] = (config as any)?.carousel || homepage?.hero || [];

  // Map slides with custom text from config if available
  const slides = rawSlides.map((slide: any, index: number) => {
    const keys = ["image one", "image two", "image three", "image four", "image five"];
    const customText = config?.carouselImageText?.[keys[index]];
    
    if (customText) {
      return {
        ...slide,
        title: customText[0],
        subtitle: customText[1],
      };
    }
    return slide;
  });

  const next = useCallback(() => { 
    if (slides.length) setCurrent((p) => (p + 1) % slides.length); 
  }, [slides.length]);

  const prev = useCallback(() => { 
    if (slides.length) setCurrent((p) => (p - 1 + slides.length) % slides.length); 
  }, [slides.length]);

  useEffect(() => { 
    if (!slides.length) return; 
    const t = setInterval(next, 8000); 
    return () => clearInterval(t); 
  }, [next, slides.length]);

  if (!slides.length) return null;

  return (
    <div id="elegant-hero-root" className="relative w-full overflow-hidden" 
         style={{ height: "var(--theme-hero-mobile-height)" }}>
      <style jsx>{`@media (min-width:1024px) { #elegant-hero-root { height:var(--theme-hero-height) !important; } }`}</style>

      <AnimatePresence>
        <motion.div 
          key={current} 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} 
          className="absolute inset-0"
        >
          {/* Framed Background */}
          <div className="absolute inset-0 p-4 lg:p-8">
            <motion.div 
              initial={{ scale: 1.1, clipPath: "inset(10% 10% 10% 10%)" }}
              animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full overflow-hidden rounded-sm"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: `url(${getMediaUrl(slides[current].image)})` }} 
              />
              <div className="absolute inset-0 bg-black/30 backdrop-grayscale-[0.2]" />
            </motion.div>
          </div>

          {/* Centered Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-10">
            <motion.div
              initial={{ opacity: 0, letterSpacing: "1em" }}
              animate={{ opacity: 0.6, letterSpacing: "0.5em" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="mb-8 text-[10px] font-bold uppercase text-white"
            >
              {theme.components.hero.badgeText}
            </motion.div>

            <div className="relative">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.8, duration: 1.2 }}
                className="font-serif text-5xl font-light italic leading-[1.1] text-white drop-shadow-lg sm:text-7xl lg:text-9xl"
                style={{ 
                  fontFamily: "var(--theme-heading-font)",
                  letterSpacing: "-0.02em" 
                }}
              >
                {slides[current].title}
              </motion.h2>
              
              {/* Decorative line under title */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.2, duration: 1.5 }}
                className="mt-6 h-px bg-white/30"
              />
            </div>

            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.7 }} 
              transition={{ delay: 1.4 }} 
              className="mt-8 max-w-xl text-sm font-light tracking-wide text-white sm:text-lg italic"
            >
              {slides[current].subtitle}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: 1.6 }} 
              className="mt-14"
            >
              <button className="group flex items-center gap-8 border-b border-white/40 pb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-white transition-all hover:border-white hover:gap-12">
                {slides[current].cta}
                <ArrowRight className="size-4" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Minimalist Controls */}
      <div className="absolute bottom-12 right-12 z-20 flex flex-col gap-6">
        <div className="flex flex-col items-center gap-4">
          <span className="text-[10px] font-bold text-white/40 tabular-nums">0{current + 1}</span>
          <div className="h-20 w-px bg-white/20">
            <motion.div 
              key={current}
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 8, ease: "linear" }}
              className="w-full bg-white"
            />
          </div>
          <span className="text-[10px] font-bold text-white/40 tabular-nums">0{slides.length}</span>
        </div>
      </div>

      <div className="absolute left-12 bottom-12 z-20 flex gap-4">
        <button onClick={prev} className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:bg-white hover:text-black">
          <ChevronLeft className="size-5" />
        </button>
        <button onClick={next} className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:bg-white hover:text-black">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}

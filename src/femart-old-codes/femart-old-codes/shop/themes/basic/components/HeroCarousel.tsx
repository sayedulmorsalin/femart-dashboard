"use client";

// ─── Basic HeroCarousel ────────────────────────────────────────────────
// Gradient overlay, bordered CTA, purple accents.

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";
import type { HeroBanner } from "@/lib/shop/types";
import type { ThemedHeroCarouselProps } from "@/themes/types";
import { getMediaUrl } from "@/lib/utils";

export function BasicHeroCarousel({}: ThemedHeroCarouselProps) {
  const homepage = useHomepage();
  const config = useShopConfig();
  const { theme } = useTheme();
  const [current, setCurrent] = useState(0);

  const rawSlides: HeroBanner[] = (config as any)?.carousel || homepage?.hero || [];
  const heroConfig = theme.components.hero;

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
    if (slides.length === 0) return;
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    if (slides.length === 0) return;
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, slides.length]);

  if (slides.length === 0) return null;

  return (
    <div
      id="basic-hero-root"
      className="relative w-full overflow-hidden bg-secondary"
      style={{
        height: `var(--theme-hero-mobile-height)`,
        borderRadius: `var(--theme-hero-radius)`,
      }}
    >
      <style jsx>{`
        @media (min-width: 1024px) {
          #basic-hero-root { height: var(--theme-hero-height) !important; }
        }
      `}</style>

      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${getMediaUrl(slides[current].image)})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-hero-overlay)] via-[var(--theme-hero-overlay-via)] to-transparent" />
          </motion.div>

          <div className="relative z-10 flex h-full items-center px-6 sm:px-16">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span
                  className="mb-4 inline-block text-[9px] font-bold uppercase tracking-[0.4em]"
                  style={{ color: "var(--accent)" }}
                >
                  {heroConfig.badgeText}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="whitespace-pre-line text-4xl font-bold leading-[1.1] text-white drop-shadow-lg sm:text-5xl lg:text-7xl"
                style={{
                  fontFamily: "var(--theme-heading-font)",
                  fontWeight: "var(--theme-heading-weight)",
                  letterSpacing: "var(--theme-heading-tracking)",
                  fontStyle: "var(--theme-heading-style)",
                }}
              >
                {slides[current].title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="mt-4 max-w-md text-sm font-light text-white/70 sm:text-base"
              >
                {slides[current].subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="mt-10"
              >
                <button className="group relative flex h-14 items-center gap-4 bg-white px-10 text-[11px] font-bold uppercase tracking-widest text-black transition-all hover:bg-accent hover:text-accent-foreground">
                  {slides[current].cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  <div className="absolute inset-0 -m-1 border border-white/20 transition-all group-hover:-m-2 group-hover:border-accent/40" />
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Controls */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-4 sm:right-16">
        <button onClick={prev} className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-black">
          <ChevronLeft className="size-5 transition-transform group-active:scale-90" />
        </button>
        <button onClick={next} className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-black">
          <ChevronRight className="size-5 transition-transform group-active:scale-90" />
        </button>
      </div>

      {/* Progress */}
      <div className="absolute bottom-8 left-8 z-20 flex gap-2 sm:left-16">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="group relative h-1 overflow-hidden transition-all duration-300"
            style={{ width: index === current ? '60px' : '20px' }}
          >
            <div className={`h-full w-full ${index === current ? "bg-accent" : "bg-white/30"}`} />
            {index === current && (
              <motion.div className="absolute inset-0 bg-white" initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 6, ease: "linear" }} />
            )}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black/20 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black/10 to-transparent" />
    </div>
  );
}

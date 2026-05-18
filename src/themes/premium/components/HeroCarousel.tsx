"use client";

// ─── Pinterest-Inspired Premium HeroCarousel ──────────────────────────────
// Atmospheric, editorial layout with parallax, floating elements, and
// sophisticated glassmorphism. Focus on depth and minimalism.

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useHomepage, useShopConfig } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";
import type { HeroBanner } from "@/lib/shop/types";
import type { ThemedHeroCarouselProps } from "@/themes/types";
import { getMediaUrl } from "@/lib/utils";

export function PremiumHeroCarousel({ }: ThemedHeroCarouselProps) {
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
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [next, slides.length]);

  if (!slides.length) return null;

  return (
    <div id="premium-hero-root" className="group relative w-full overflow-hidden bg-[#111]"
      style={{
        height: "var(--theme-hero-mobile-height)",
        borderRadius: "var(--theme-hero-radius)"
      }}>
      <style jsx>{`@media (min-width:1024px) { #premium-hero-root { height:var(--theme-hero-height) !important; } }`}</style>

      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Main Parallax Image */}
          <motion.div
            initial={{ scale: 1.15, filter: "blur(4px)" }}
            animate={{ scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${getMediaUrl(slides[current].image)})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>

          {/* Floating Aesthetic Element (Pinterest-Style depth) */}
          <motion.div
            initial={{ y: 100, opacity: 0, rotate: 2 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
            className="absolute bottom-20 right-20 z-20 hidden aspect-[2/3] w-48 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-1 shadow-2xl backdrop-blur-md lg:block"
          >
            <img src={getMediaUrl(slides[(current + 1) % slides.length].image)} className="size-full object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-700" alt="Upcoming" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/60">Next Preview</p>
              <p className="text-[10px] font-serif italic text-white">{slides[(current + 1) % slides.length].title.split('\n')[0]}</p>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <div className="relative z-10 flex h-full items-center px-8 sm:px-20">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: 40 }}
                  transition={{ delay: 0.4 }}
                  className="h-px bg-[var(--theme-gold)]"
                />
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--theme-gold)]"
                >
                  {theme.components.hero.badgeText}
                </motion.span>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="whitespace-pre-line text-5xl font-bold leading-[0.95] text-white drop-shadow-lg sm:text-7xl lg:text-8xl"
                style={{
                  fontFamily: "var(--theme-heading-font)",
                  fontWeight: "var(--theme-heading-weight)",
                  letterSpacing: "-0.04em"
                }}
              >
                {slides[current].title}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mt-8 flex items-start gap-12"
              >
                <div className="hidden h-12 w-px bg-white/20 sm:block" />
                <div className="max-w-md">
                  <p className="text-base font-light leading-relaxed text-white/60 sm:text-lg italic font-serif">
                    {slides[current].subtitle}
                  </p>

                  <div className="mt-10 flex flex-wrap gap-6">
                    <button className="group flex h-14 items-center gap-6 rounded-full bg-white px-10 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:bg-[var(--theme-gold)] hover:text-white active:scale-95">
                      {slides[current].cta}
                      <div className="flex size-6 items-center justify-center rounded-full bg-black/5 group-hover:bg-white/20 transition-colors">
                        <ArrowRight className="size-3" />
                      </div>
                    </button>

                    <button className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.3em] text-white/80 hover:text-white transition-colors">
                      <div className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                        <Play className="size-3 fill-current" />
                      </div>
                      Watch Film
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Side Vertical Branding */}
      <div className="absolute left-8 top-1/2 hidden -translate-y-1/2 vertical-text lg:block">
        <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-white/20">ESTABLISHED MCXXIV — ATELIER</span>
      </div>

      {/* Pinterest-Style Glass Controls */}
      <div className="absolute bottom-12 right-8 z-30 flex items-center gap-2 sm:right-20">
        <button onClick={prev} className="flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-90">
          <ChevronLeft className="size-5" />
        </button>
        <div className="h-8 w-px bg-white/10 mx-2" />
        <button onClick={next} className="flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-90">
          <ChevronRight className="size-5" />
        </button>
      </div>

      {/* Progress Bars */}
      <div className="absolute bottom-12 left-8 z-30 flex gap-3 sm:left-20">
        {slides.map((_: any, i: number) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="group relative h-1 overflow-hidden transition-all duration-700"
            style={{ width: i === current ? '80px' : '30px' }}
          >
            <div className={`h-full w-full ${i === current ? "bg-[var(--theme-gold)]" : "bg-white/10"}`} />
            {i === current && (
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 7, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: translateY(-50%) rotate(180deg);
        }
      `}</style>
    </div>
  );
}

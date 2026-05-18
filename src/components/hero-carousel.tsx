"use client";

// ─── Theme-Aware Hero Carousel ─────────────────────────────────────────
// Reads hero banners from homepage snapshot (no API calls).
// Adapts visual style based on active theme variant.
// 3 overlay styles: gradient (basic), cinematic (premium), vignette (elegant)
// 3 CTA styles: bordered (basic), filled (premium), outlined (elegant)

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useHomepage } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";
import type { HeroBanner } from "@/lib/shop/types";
import { getMediaUrl } from "@/lib/utils";

export function HeroCarousel() {
  const homepage = useHomepage();
  const { theme, themeName } = useTheme();
  const [current, setCurrent] = useState(0);

  const slides: HeroBanner[] = homepage?.hero || [];
  const heroConfig = theme.components.hero;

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

  // ── Overlay Style ──
  const overlayStyles = {
    gradient: "bg-gradient-to-r from-[var(--theme-hero-overlay)] via-[var(--theme-hero-overlay-via)] to-transparent",
    cinematic: "bg-gradient-to-t from-[var(--theme-hero-overlay)] via-transparent to-[var(--theme-hero-overlay-via)]",
    vignette: "bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--theme-hero-overlay)_100%)]",
  };

  // ── CTA Button Styles ──
  const ctaStyles = {
    bordered: "group relative flex h-14 items-center gap-4 bg-white px-10 text-[11px] font-bold uppercase tracking-widest text-black transition-all hover:bg-accent hover:text-white",
    filled: "group relative flex h-14 items-center gap-4 bg-[var(--theme-gold)] px-10 text-[11px] font-bold uppercase tracking-widest text-white transition-all hover:brightness-110",
    outlined: "group relative flex h-14 items-center gap-4 border border-white/60 bg-transparent px-10 text-[11px] font-bold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black",
  };

  // ── CTA Border Decoration ──
  const ctaBorderStyles = {
    bordered: "absolute inset-0 -m-1 border border-white/20 transition-all group-hover:-m-2 group-hover:border-accent/40",
    filled: "absolute inset-0 -m-1 border border-[var(--theme-gold)]/30 transition-all group-hover:-m-2 group-hover:border-[var(--theme-gold)]/60",
    outlined: "hidden",
  };

  // ── Hero Badge Text ──
  const badgeText = heroConfig.badgeText;

  return (
    <div
      className="relative w-full overflow-hidden bg-secondary"
      style={{
        height: `var(--theme-hero-mobile-height)`,
        borderRadius: `var(--theme-hero-radius)`,
      }}
    >
      {/* Responsive height override for desktop */}
      <style jsx>{`
        @media (min-width: 1024px) {
          div { height: var(--theme-hero-height) !important; }
        }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative h-full w-full"
        >
          {/* Background Image with Zoom */}
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${getMediaUrl(slides[current].image)})` }}
          >
            {/* Theme-aware Overlay */}
            <div className={`absolute inset-0 ${overlayStyles[heroConfig.overlayStyle]}`} />
          </motion.div>

          {/* Content Wrapper */}
          <div className="relative z-10 flex h-full items-center px-6 sm:px-16">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span
                  className="mb-4 inline-block text-[9px] font-bold uppercase tracking-[0.4em]"
                  style={{
                    color: themeName === "elegant" ? "var(--theme-gold)" : "var(--accent)",
                  }}
                >
                  {badgeText}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="whitespace-pre-line text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-7xl"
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
                <button className={ctaStyles[heroConfig.ctaStyle]}>
                  {slides[current].cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  {/* Decorative Border */}
                  <div className={ctaBorderStyles[heroConfig.ctaStyle]} />
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-4 sm:right-16">
        <button
          onClick={prev}
          className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-black"
        >
          <ChevronLeft className="size-5 transition-transform group-active:scale-90" />
        </button>
        <button
          onClick={next}
          className="group flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-black"
        >
          <ChevronRight className="size-5 transition-transform group-active:scale-90" />
        </button>
      </div>

      {/* Progress Indicators */}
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
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 6, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Aesthetic Accents */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black/20 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black/10 to-transparent" />
    </div>
  );
}

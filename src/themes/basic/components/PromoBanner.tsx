"use client";

// ─── Basic PromoBanner ─────────────────────────────────────────────────
import { useShopConfig } from "@/lib/shop/shop-context";
import type { ThemedPromoBannerProps } from "@/themes/types";

export function BasicPromoBanner({ }: ThemedPromoBannerProps) {
  const config = useShopConfig();
  const promo = config?.promobanner;

  if (!promo?.enabled) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 lg:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2D1A3D] to-[#1A1225] border border-white/5 shadow-2xl">
        <div className="grid md:grid-cols-[1fr_350px]">
          <div className="relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="mb-6 inline-block w-fit px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] bg-white/10 text-white backdrop-blur-md rounded-full border border-white/10">
              Limited Time Event
            </span>
            <h2
              className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white leading-[1.1]"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              {promo.text}
            </h2>
            <p className="max-w-2xl text-base font-light leading-relaxed text-white/60 sm:text-lg">
              {promo.subtext || "Experience the pinnacle of fashion and elegance with our curated collections."}
            </p>
            <div className="mt-10">
              <button className="group flex h-14 items-center gap-4 bg-white px-10 text-[11px] font-bold uppercase tracking-widest text-black transition-all hover:bg-[var(--theme-secondary)] hover:text-white">
                Shop the Collection
                <div className="absolute inset-0 -m-1 border border-white/20 transition-all group-hover:-m-2 group-hover:border-white/40" />
              </button>
            </div>
          </div>

          <div className="relative hidden md:flex flex-col items-center justify-center bg-white/5 backdrop-blur-3xl overflow-hidden border-l border-white/5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-bold text-white/[0.03] select-none">
              OFF
            </div>
            <div className="relative z-10 text-center px-12">
              <div className="text-7xl font-bold text-white mb-2" style={{ fontFamily: "var(--theme-heading-font)" }}>
                -10%
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                Member Exclusive
              </p>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--theme-primary)]/10 blur-[120px] -translate-y-1/2 translate-x-1/3 rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 blur-[80px] translate-y-1/3 -translate-x-1/4 rounded-full pointer-events-none" />
      </div>
    </section>
  );
}

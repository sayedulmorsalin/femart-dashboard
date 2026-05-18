"use client";

import Link from "next/link";
import { ArrowUpRight, Camera, Globe, MessageCircle } from "lucide-react";
import { useShopConfig } from "@/lib/shop/shop-context";
import type { ThemedFooterProps } from "@/themes/types";

const shopLinks = [
  { label: "New Arrivals", href: "/view-all/new-arrivals" },
  { label: "Boutique Collection", href: "/view-all/all-products" },
  { label: "Exclusive Deals", href: "/view-all/hot-deals" },
  { label: "Jewelry & Accents", href: "/view-all/jewelry" },
];

export function ElegantFooter({}: ThemedFooterProps) {
  const config = useShopConfig();
  const shopName = config?.shopName || "Femart";
  const tagline = config?.tagline || "Refined Elegance, Timeless Grace";

  return (
    <footer className="mt-20 border-t border-primary/5" style={{ backgroundColor: "var(--theme-footer-bg)", color: "var(--theme-footer-text)" }}>
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr_1.5fr]">
          
          <div className="space-y-8">
            <Link href="/" className="font-serif text-4xl font-bold tracking-[0.1em] uppercase text-white italic block">{shopName}</Link>
            <p className="max-w-xs text-sm font-medium leading-relaxed opacity-60 italic font-serif">"{tagline}"</p>
            <div className="flex gap-4">
              {[Camera, Globe, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white hover:text-black">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-10 text-[11px] font-bold uppercase tracking-[0.4em] text-[var(--theme-footer-text)]/40">The Series</h3>
            <nav className="flex flex-col gap-6">
              <Link href="/view-all/all-products" className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-white">
                All Archives
                <ArrowUpRight className="size-3 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
              </Link>
              <Link href="/view-all/new-arrivals" className="text-sm font-medium transition-colors hover:text-white">Recent Releases</Link>
              <Link href="/" className="text-sm font-medium transition-colors hover:text-white">The Journal</Link>
              <Link href="mailto:hello@femart.com" className="text-sm font-medium transition-colors hover:text-white">Inquiries</Link>
            </nav>
          </div>

          <div className="relative overflow-hidden rounded-sm border border-white/5 bg-white/5 p-10">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">The Platform</h3>
            <div className="space-y-6">
              <Link href="https://www.femart.shop" target="_blank" className="font-serif text-3xl font-light tracking-tight text-white/80 hover:text-white transition-colors block italic">
                femart.shop
              </Link>
              <p className="text-xs font-medium leading-relaxed opacity-40">
                The premier digital stage for high-end independent boutiques. Curate your fashion presence with unparalleled elegance.
              </p>
              <Link
                href="https://femart.shop/curate"
                target="_blank"
                className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 hover:text-white transition-all group"
              >
                Start Your Series <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-white/5 pt-10 md:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">
            © 2026 {shopName}. A Femart Production.
          </p>
          <div className="flex gap-10">
            <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 hover:opacity-100 transition-colors">Privacy</Link>
            <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 hover:opacity-100 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


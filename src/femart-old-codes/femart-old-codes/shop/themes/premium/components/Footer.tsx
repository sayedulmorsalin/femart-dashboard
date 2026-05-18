"use client";

// ─── Premium Footer ────────────────────────────────────────────────────
// Editorial 4-column, navy bg, gold accents.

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
const supportLinks = [
  { label: "Shipping Concierge", href: "/" },
  { label: "Returns & Exchanges", href: "/" },
  { label: "Private Policy", href: "/" },
  { label: "Contact Us", href: "/" },
];

export function PremiumFooter({}: ThemedFooterProps) {
  const config = useShopConfig();
  const shopName = config?.shopName || "Femart";
  const tagline = config?.tagline || "Where Dreams Meet Fashion";

  return (
    <footer className="mt-20 border-t border-[var(--theme-gold)]/10" style={{ backgroundColor: "var(--theme-footer-bg)", color: "var(--theme-footer-text)" }}>
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr_1.5fr]">
          
          {/* Column 1: Brand & Identity */}
          <div className="space-y-10">
            <Link href="/" className="font-serif text-5xl font-bold tracking-[-0.05em] uppercase text-white block">
              {shopName}
            </Link>
            <p className="max-w-xs text-sm font-medium leading-relaxed opacity-60 italic font-serif">
              "{tagline}"
            </p>
            <div className="flex gap-4">
              {[Camera, Globe, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="flex size-11 items-center justify-center rounded-full border border-[var(--theme-gold)]/20 bg-[var(--theme-gold)]/5 transition-all hover:bg-[var(--theme-gold)] hover:text-white">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: The Boutique */}
          <div>
            <h3 className="mb-10 text-[11px] font-bold uppercase tracking-[0.5em] text-[var(--theme-gold)]/70">Navigation</h3>
            <nav className="flex flex-col gap-6">
              <Link href="/view-all/all-products" className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-white">
                The Full Collection
                <ArrowUpRight className="size-3 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
              </Link>
              <Link href="/view-all/new-arrivals" className="text-sm font-medium transition-colors hover:text-white">New Arrivals</Link>
              <Link href="/" className="text-sm font-medium transition-colors hover:text-white">Our Story</Link>
              <Link href="mailto:hello@femart.com" className="text-sm font-medium transition-colors hover:text-white">Contact Concierge</Link>
            </nav>
          </div>

          {/* Column 3: Platform Promotion (Premium Styled) */}
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--theme-gold)]/20 bg-[var(--theme-gold)]/5 p-10">
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-[var(--theme-gold)]/10 blur-3xl" />
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--theme-gold)]/40">Powered by</h3>
            <div className="relative z-10 space-y-6">
              <Link href="https://www.femart.shop" target="_blank" className="font-serif text-3xl font-bold tracking-tight text-white hover:text-[var(--theme-gold)] transition-colors block">
                femart.shop
              </Link>
              <p className="text-xs font-medium leading-relaxed opacity-50">
                The ultimate ecosystem for luxury independent boutiques. Scale your fashion empire with our elite commerce engine.
              </p>
              <Link
                href="https://femart.shop/join"
                target="_blank"
                className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--theme-gold)] hover:text-white transition-all group"
              >
                Build Your Atelier <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Metadata */}
        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-[var(--theme-gold)]/10 pt-10 md:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 italic">
            © 2026 {shopName}. Crafted for Elegance.
          </p>
          <div className="flex gap-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">Currency: {config?.currency || "BDT"}</span>
            <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-colors">Privacy Policy</Link>
            <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


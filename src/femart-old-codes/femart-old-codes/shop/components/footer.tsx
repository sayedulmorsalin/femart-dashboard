"use client";

// ─── Theme-Aware Footer ────────────────────────────────────────────────
// Reads shop name from config. Adapts styling based on theme variant.
// 3 variants: standard (basic), editorial (premium), minimal (elegant)

import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Globe,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import { useShopConfig } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";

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

export function Footer() {
  const config = useShopConfig();
  const { theme, themeName } = useTheme();
  const shopName = config?.shopName || "Femart";
  const footerStyle = theme.components.footer.style;
  const tagline = config?.tagline || "A curated sanctuary for the modern woman.";

  // ── Section Label Styles by variant ──
  const sectionLabelStyles = {
    standard: "text-[11px] font-bold uppercase tracking-[0.4em] text-white/40",
    editorial: "text-[11px] font-bold uppercase tracking-[0.5em] text-[var(--theme-gold)]/70",
    minimal: "text-[12px] font-medium tracking-[0.2em] text-[var(--theme-footer-text)]/40",
  };

  // ── Logo Styles ──
  const logoStyles = {
    standard: "font-serif text-5xl font-bold tracking-tighter text-white",
    editorial: "font-serif text-5xl font-bold tracking-[-0.05em] uppercase text-white",
    minimal: "font-serif text-4xl font-bold tracking-[0.1em] uppercase text-white italic",
  };

  return (
    <footer
      className="mt-20"
      style={{
        backgroundColor: "var(--theme-footer-bg)",
        color: "var(--theme-footer-text)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 pt-15 pb-10 lg:px-6">
        <div
          className={`grid gap-12 ${
            footerStyle === "minimal"
              ? "lg:grid-cols-[1.5fr_1fr_1.5fr]"
              : "lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]"
          }`}
        >
          {/* Brand Story */}
          <div className="space-y-8">
            <Link href="/" className={logoStyles[footerStyle]}>
              {shopName}
            </Link>
            <p className="max-w-xs text-sm font-medium leading-relaxed opacity-60">
              {tagline}
            </p>
            <div className="flex gap-4">
              {config?.socialLinks?.facebook && (
                <a
                  href={config.socialLinks.facebook}
                  className="flex size-11 items-center justify-center rounded-full border border-current/10 bg-white/5 transition-all hover:bg-white hover:text-[var(--theme-footer-bg)]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" />
                </a>
              )}
              {config?.socialLinks?.instagram && (
                <a
                  href={config.socialLinks.instagram}
                  className="flex size-11 items-center justify-center rounded-full border border-current/10 bg-white/5 transition-all hover:bg-white hover:text-[var(--theme-footer-bg)]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Camera className="size-4" />
                </a>
              )}
              {config?.socialLinks?.website && (
                <a
                  href={config.socialLinks.website}
                  className="flex size-11 items-center justify-center rounded-full border border-current/10 bg-white/5 transition-all hover:bg-white hover:text-[var(--theme-footer-bg)]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe className="size-4" />
                </a>
              )}
              {!config?.socialLinks && [Camera, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-11 items-center justify-center rounded-full border border-current/10 bg-white/5 transition-all hover:bg-white hover:text-[var(--theme-footer-bg)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`mb-8 ${sectionLabelStyles[footerStyle]}`}>
              {footerStyle === "editorial" ? "Collections" : "Curation"}
            </h3>
            <nav className="flex flex-col gap-5">
              {shopLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="size-3 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Service Links — hidden in minimal */}
          {footerStyle !== "minimal" && (
            <div>
              <h3 className={`mb-8 ${sectionLabelStyles[footerStyle]}`}>
                Assistance
              </h3>
              <nav className="flex flex-col gap-5">
                {supportLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}

          {/* Atelier Info */}
          <div className="space-y-8">
            <h3 className={sectionLabelStyles[footerStyle]}>
              {footerStyle === "editorial" ? "Maison" : footerStyle === "minimal" ? "Contact" : "Atelier"}
            </h3>
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">Visit Us</span>
                <p className="text-sm font-medium">Boutique Lane, Gulshan, Dhaka</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">Inquiries</span>
                <a href="mailto:hello@femart.com" className="text-sm font-medium hover:text-white transition-colors">hello@femart.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-current/10 pt-5 md:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70">
            © 2026 {shopName}.
          </p>
          <div className="flex gap-8">
            {["Privacy", "Terms", "Support"].map((item) => (
              <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70 hover:opacity-100 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

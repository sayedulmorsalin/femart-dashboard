"use client";

import { useState } from "react";

// ─── Basic Footer ──────────────────────────────────────────────────────
// Standard 4-column footer with purple accent. Original Femart style.

import Link from "next/link";
import { ArrowUpRight, Globe, Camera, MessageCircle, Phone } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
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

export function BasicFooter({ }: ThemedFooterProps) {
  const config = useShopConfig();
  const [activePolicy, setActivePolicy] = useState<"shipping" | "returns" | "privacy" | "terms" | null>(null);

  const shopName = config?.shopName || "Femart";
  const tagline = config?.tagline || "A curated sanctuary for the modern woman.";

  return (
    <footer
      className="mt-20 border-t border-border/40"
      style={{ backgroundColor: "var(--theme-footer-bg)", color: "var(--theme-footer-text)" }}
    >
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1.5fr]">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <Link href="/" className="font-serif text-4xl font-bold tracking-tight text-white block">
              {shopName}
            </Link>
            <p className="max-w-xs text-sm font-light leading-relaxed opacity-70">
              {tagline}
            </p>
            <div className="flex gap-4 pt-2">
              {config?.socialLinks?.facebook && (
                <a
                  href={config.socialLinks.facebook.startsWith('http') ? config.socialLinks.facebook : `https://${config.socialLinks.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white hover:text-[#2D1A3D]"
                  title="Follow us on Facebook"
                >
                  <Globe className="size-4" />
                </a>
              )}
              {config?.socialLinks?.instagram && (
                <a
                  href={config.socialLinks.instagram.startsWith('http') ? config.socialLinks.instagram : `https://${config.socialLinks.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white hover:text-[#2D1A3D]"
                  title="Follow us on Instagram"
                >
                  <Camera className="size-4" />
                </a>
              )}
              {config?.whatsapp && (
                <a
                  href={`https://wa.me/${config.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white hover:text-[#2D1A3D]"
                  title="Chat on WhatsApp"
                >
                  <MessageCircle className="size-4" />
                </a>
              )}
            </div>

            {/* Display phone number explicitly below icons */}
            {config?.whatsapp && (
              <div className="pt-2">
                <a
                  href={`tel:${config.whatsapp}`}
                  className="flex items-center gap-2 text-[15px] font-bold uppercase tracking-[0.3em] opacity-50 hover:opacity-100 transition-opacity"
                  title="Call us"
                >
                  <Phone className="size-3" /> {config.whatsapp}
                </a>
              </div>
            )}
          </div>

          {/* Quick Support */}
          <div>
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
              Assistance
            </h3>
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => setActivePolicy("shipping")}
                className="text-left text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
              >
                Shipping info
              </button>
              <button
                onClick={() => setActivePolicy("returns")}
                className="text-left text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
              >
                Returns & Exchanges
              </button>
              <button
                onClick={() => setActivePolicy("privacy")}
                className="text-left text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
              >
                Privacy Policy
              </button>
            </nav>
          </div>

          {/* Policy Sheet */}
          <Sheet open={!!activePolicy} onOpenChange={(open) => !open && setActivePolicy(null)}>
            <SheetContent side="right" className="!w-screen !max-w-full sm:!max-w-md border-none p-0">
              <div className="flex h-full flex-col bg-background p-8 pt-20">
                <div className="mb-8">
                  <h2 className="font-serif text-3xl font-bold tracking-tight text-primary capitalize">
                    {activePolicy?.replace('-', ' ')}
                  </h2>
                  <div className="mt-2 h-1 w-12 bg-primary/20 rounded-full" />
                </div>

                <div className="flex-1 overflow-y-auto space-y-6 text-sm leading-relaxed text-muted-foreground">
                  {activePolicy === "shipping" && (
                    <div className="space-y-4">
                      <p>At <span className="font-bold text-primary">{shopName}</span>, we strive to deliver your fashion picks with the utmost care and speed.</p>
                      <div className="rounded-2xl bg-secondary/30 p-6 space-y-4">
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Processing Time</h4>
                          <p>Orders are typically processed within 24-48 hours during business days.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Delivery Estimate</h4>
                          <p>Standard shipping takes 3-5 business days. Express options are available at checkout.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Tracking</h4>
                          <p>A tracking number will be sent to your email as soon as your package leaves our boutique.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePolicy === "returns" && (
                    <div className="space-y-4">
                      <p>We want you to love your purchase from <span className="font-bold text-primary">{shopName}</span>. If something isn't right, we're here to help.</p>
                      <div className="rounded-2xl bg-secondary/30 p-6 space-y-4">
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Return Window</h4>
                          <p>Items can be returned within 7 days of delivery in their original condition and packaging.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Process</h4>
                          <p>Contact our concierge team via WhatsApp or Email to initiate a return request.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Refunds</h4>
                          <p>Once inspected, refunds are processed to your original payment method within 5-7 business days.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePolicy === "privacy" && (
                    <div className="space-y-4">
                      <p>Your trust is the foundation of <span className="font-bold text-primary">{shopName}</span>. We protect your personal data with industry-standard encryption.</p>
                      <div className="rounded-2xl bg-secondary/30 p-6 space-y-4">
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Data Collection</h4>
                          <p>We only collect information necessary to process your orders and improve your shopping experience.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Security</h4>
                          <p>All payments are handled through secure gateways. We never store your credit card details.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Cookies</h4>
                          <p>We use essential cookies to keep your cart active and remember your preferences.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {activePolicy === "terms" && (
                    <div className="space-y-4">
                      <p>By accessing and using <span className="font-bold text-primary">{shopName}</span>, you agree to comply with our boutique standards and service terms.</p>
                      <div className="rounded-2xl bg-secondary/30 p-6 space-y-4">
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Use of Service</h4>
                          <p>Our platform is intended for users 18 years or older. All orders are subject to availability and confirmation of the order price.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Product Accuracy</h4>
                          <p>We strive to display colors and details accurately, but actual appearance may vary depending on your device settings.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest mb-1">Intellectual Property</h4>
                          <p>Content on <span className="font-bold text-primary">{shopName}</span> is protected by copyright and may not be used without explicit permission.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-border/50">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
                    Need more help? Contact <span className="text-primary">{shopName}</span> Support.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Platform Info (Femart.shop) */}
          <div className="rounded-2xl bg-white/5 p-8 border border-white/10">
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Powered by</h3>
            <div className="space-y-4">
              <Link href="https://www.femart.shop" target="_blank" className="text-2xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity block">
                femart.shop
              </Link>
              <p className="text-xs font-light leading-relaxed opacity-60">
                The ultimate SaaS platform for independent fashion boutiques. Create your own premium online store in minutes.
              </p>
              <Link
                href="https://femart.shop/"
                target="_blank"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[var(--theme-primary)] hover:text-white transition-colors"
              >
                Launch your shop <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-40">
            © 2026 {shopName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-40">
              Currency: {config?.currency || "BDT"}
            </span>
            <button
              onClick={() => setActivePolicy("terms")}
              className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

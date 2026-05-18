"use client";

import { motion } from "framer-motion";
import { Globe, Send, MessageCircle, Heart } from "lucide-react";

export default function FooterSection() {
  return (
    <section className="snap-section bg-[var(--color-charcoal)] flex flex-col justify-between pt-14 sm:pt-20">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 pb-12 sm:pb-20 border-b border-white/10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4 sm:mb-6">
              femart<span className="text-[var(--color-rose)]">.</span>
            </h3>
            <p className="text-white/40 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base max-w-xs">
              Celebrating the artistry of women worldwide. Every purchase is a vote for creativity, independence & craftsmanship.
            </p>
            <div className="flex gap-3">
              {[Globe, Send, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:bg-[var(--color-rose)] hover:text-white hover:border-[var(--color-rose)] transition-all duration-300"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="font-semibold text-white/70 mb-4 sm:mb-6 uppercase tracking-[0.15em] text-xs">
              Discover
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-[var(--color-rose-light)] transition-colors duration-200">Browse Ateliers</a></li>
              <li><a href="#" className="hover:text-[var(--color-rose-light)] transition-colors duration-200">Trending Finds</a></li>
              <li><a href="#" className="hover:text-[var(--color-rose-light)] transition-colors duration-200">New Arrivals</a></li>
              <li><a href="#" className="hover:text-[var(--color-rose-light)] transition-colors duration-200">Collections</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white/70 mb-4 sm:mb-6 uppercase tracking-[0.15em] text-xs">
              For Sellers
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-[var(--color-gold-light)] transition-colors duration-200">Open Your Shop</a></li>
              <li><a href="#" className="hover:text-[var(--color-gold-light)] transition-colors duration-200">Seller Dashboard</a></li>
              <li><a href="#" className="hover:text-[var(--color-gold-light)] transition-colors duration-200">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-[var(--color-gold-light)] transition-colors duration-200">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white/70 mb-4 sm:mb-6 uppercase tracking-[0.15em] text-xs">
              Company
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-white/70 transition-colors duration-200">Our Story</a></li>
              <li><a href="#" className="hover:text-white/70 transition-colors duration-200">Support</a></li>
              <li><a href="#" className="hover:text-white/70 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white/70 transition-colors duration-200">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[var(--color-charcoal-light)]/50 py-6 sm:py-8">
        <div className="container mx-auto px-5 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-white/25 text-xs sm:text-sm font-medium">
            © 2026 Femart. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-white/25 text-xs sm:text-sm font-medium">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[var(--color-rose)] fill-[var(--color-rose)]" />
            <span>for women who build</span>
          </div>
        </div>
      </div>
    </section>
  );
}

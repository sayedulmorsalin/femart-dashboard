"use client";

import { motion } from "framer-motion";
import { SHOPS } from "@/data/mock";
import { ArrowUpRight, Crown } from "lucide-react";

export default function FeaturedShops() {
  const featuredShops = SHOPS.filter((s) => s.featured);

  return (
    <section className="snap-section bg-[var(--color-cream)] flex flex-col justify-center py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-rose)] mb-3 block">
              Curated Discovery
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-charcoal)] mb-3">
              Elite Ateliers <span className="text-lg font-sans font-normal text-[var(--color-slate)] align-middle ml-2"> &amp; New Frontiers</span>
            </h2>
            <p className="text-[var(--color-slate)] text-base sm:text-lg max-w-xl">
              From established heritage brands to rising female founders launching their <span className="italic font-medium text-[var(--color-charcoal)]">femart.com</span> subdomains today.
            </p>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-[var(--color-rose-dark)] font-semibold text-sm flex items-center gap-1.5 hover:text-[var(--color-gold-dark)] transition-colors self-start md:self-auto"
          >
            View All <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Shop grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {featuredShops.map((shop, index) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant hover:shadow-lifted transition-all duration-500 border border-[var(--color-mist)]/50"
            >
              <div className="aspect-[3/4] sm:aspect-[4/5] relative overflow-hidden">
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                {/* Featured & Subdomain badge */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-col gap-2">
                  <span className="px-2.5 sm:px-3 py-1 glass-warm rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-rose-dark)] flex items-center gap-1">
                    <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Featured
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-white flex items-center gap-1 self-start">
                    {shop.slug}.femart.com
                  </span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-4 sm:p-5 lg:p-6">
                <span className="text-[10px] sm:text-xs font-semibold text-[var(--color-gold-dark)] uppercase tracking-[0.15em] mb-1 block">
                  {shop.category}
                </span>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-rose)] transition-colors duration-300">
                  {shop.name}
                </h3>
              </div>

              <a
                href={`https://${shop.slug}.femart.com`}
                className="absolute inset-0 z-10"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="sr-only">Visit {shop.name}</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SHOPS } from "@/data/mock";
import { Sparkles } from "lucide-react";

export default function NewShops() {
  return (
    <section className="snap-section bg-[var(--color-cream-dark)] flex flex-col justify-center py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-gold-dark)] mb-3 block">
              Just Arrived
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-charcoal)] mb-3 sm:mb-4">
              Newest Creators
            </h2>
            <p className="text-[var(--color-slate)] text-base sm:text-lg max-w-md mx-auto">
              Fresh talent joining our community — be the first to discover them.
            </p>
          </motion.div>
        </div>

        {/* Chip grid */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {SHOPS.map((shop, i) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-elegant border border-[var(--color-mist)]/60 flex items-center gap-3 sm:gap-4 hover:shadow-lifted transition-all duration-300 cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-[var(--color-blush)] group-hover:ring-[var(--color-gold-light)] transition-all">
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[var(--color-charcoal)]">
                  {shop.name}
                </h3>
                <span className="text-[10px] sm:text-xs font-semibold text-[var(--color-gold-dark)] bg-[var(--color-blush)] px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> New
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

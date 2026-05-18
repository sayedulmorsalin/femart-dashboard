"use client";

import { motion } from "framer-motion";
import { SHOPS } from "@/data/mock";
import { TrendingUp, Eye } from "lucide-react";

export default function TrendingShops() {
  return (
    <section className="snap-section bg-white flex flex-col justify-center py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-14">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[var(--color-blush)] rounded-xl sm:rounded-2xl flex items-center justify-center text-[var(--color-rose)]">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[var(--color-charcoal)]">
              Rising This Week
            </h2>
            <p className="text-sm text-[var(--color-slate)] hidden sm:block">
              Creators gaining momentum right now
            </p>
          </div>
        </div>

        {/* Shop list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {SHOPS.slice(0, 3).map((shop, i) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 sm:gap-5 p-4 sm:p-6 rounded-2xl sm:rounded-[1.5rem] hover:bg-[var(--color-cream)] transition-all duration-300 border border-transparent hover:border-[var(--color-mist)] group cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-[var(--color-mist)] group-hover:ring-[var(--color-rose-light)] transition-all duration-300">
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-[var(--color-charcoal)] mb-0.5 truncate">
                  {shop.name}
                </h3>
                <p className="text-[var(--color-slate)] text-sm mb-1.5">{shop.category}</p>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--color-rose)]">
                  <Eye className="w-3.5 h-3.5" />
                  <span>1.2k views this week</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

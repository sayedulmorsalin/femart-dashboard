"use client";

import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/mock";
import { ArrowRight } from "lucide-react";

export default function Categories() {
  return (
    <section className="snap-section bg-[var(--color-charcoal)] flex flex-col justify-center py-24 sm:py-32 overflow-hidden relative">
      {/* Background orbs - Keeping the dark theme you liked */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full blur-[180px] opacity-10 bg-[var(--color-rose)] -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] rounded-full blur-[150px] opacity-5 bg-[var(--color-gold)] translate-y-1/2 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <motion.div 
            className="col-span-12 lg:col-span-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[var(--color-gold-light)] font-semibold tracking-[0.3em] uppercase text-xs mb-4 block">
              The Collection
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white leading-[1.1]">
              Browse by <br />
              <span className="text-gradient-rose italic">Curated Field</span>
            </h2>
          </motion.div>
          <motion.div 
            className="col-span-12 lg:col-span-5 lg:col-start-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[var(--color-mist)]/60 text-lg sm:text-xl font-light leading-relaxed">
              We&apos;ve organized our community into four core disciplines, 
              connecting you with the finest female artisans in each field.
            </p>
          </motion.div>
        </div>

        {/* Staggered Masonry-Style Grid for Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden rounded-[2.5rem] cursor-pointer shadow-2xl ${
                index % 2 === 0 ? "h-[500px] sm:h-[650px]" : "h-[450px] sm:h-[550px] lg:mt-12"
              }`}
            >
              {/* Background Image */}
              <motion.img 
                src={cat.image} 
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)] via-[var(--color-charcoal)]/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <span className="text-[var(--color-gold-light)] font-bold text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3 block">
                    {cat.count}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4 transition-all duration-500">
                    {cat.name}
                  </h3>
                  
                  <div className="overflow-hidden">
                    <p className="text-white/60 text-sm sm:text-base mb-8 max-w-[240px] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3 text-white font-semibold text-sm group/btn">
                    <span className="h-[1px] w-8 bg-[var(--color-gold-light)] transition-all duration-500 group-hover/btn:w-12" />
                    <span className="tracking-wider">Explore Field</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover/btn:translate-x-2" />
                  </div>
                </motion.div>
              </div>

              {/* Architectural Accent */}
              <div className="absolute top-8 right-8 w-10 h-10 border-t border-r border-white/10 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

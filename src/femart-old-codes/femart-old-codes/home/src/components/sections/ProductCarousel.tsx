"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/mock";
import { ArrowRight, ArrowLeft, MessageCircle, ExternalLink } from "lucide-react";
import { useRef } from "react";

export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <section className="snap-section bg-[var(--color-cream)] flex flex-col justify-center overflow-hidden py-24 sm:py-32 relative">
      {/* Subtle organic shapes for light mode */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full blur-[120px] bg-[var(--color-blush)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 mb-16 sm:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <span className="text-[var(--color-rose)] font-semibold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-4 block">
              Individual Stories
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[var(--color-charcoal)] mb-6 leading-tight">
              The <span className="text-[var(--color-rose)] italic">Signature</span> List
            </h2>
            <p className="text-[var(--color-slate)] text-lg sm:text-xl font-light">
              A curated scroll of individual masterpieces from our global community of makers.
            </p>
          </motion.div>

          <div className="flex items-center gap-6">
             <div className="hidden sm:flex gap-3">
                <button 
                  onClick={scrollLeft}
                  className="w-12 h-12 rounded-full border border-[var(--color-mist)] flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                  aria-label="Scroll left"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={scrollRight}
                  className="w-12 h-12 rounded-full border border-[var(--color-mist)] flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                  aria-label="Scroll right"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
             </div>
             <button className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-rose-dark)] flex items-center gap-2 group whitespace-nowrap">
                Full Catalog <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
             </button>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 sm:gap-16 overflow-x-auto pb-20 px-6 sm:px-20 no-scrollbar snap-x"
      >
        {PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-none w-[280px] sm:w-[350px] md:w-[420px] snap-center group"
          >
            {/* Image Wrap - Clean & Floating */}
            <div className="relative mb-8 overflow-hidden rounded-2xl sm:rounded-3xl shadow-elegant group-hover:shadow-lifted transition-all duration-700">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover aspect-[4/5] transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Floating Action Button - Quick Connect */}
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <button className="absolute bottom-6 right-6 w-14 h-14 bg-white text-[var(--color-charcoal)] rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl hover:bg-[var(--color-rose)] hover:text-white active:scale-90">
                <MessageCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Minimalist Details */}
            <div className="px-2">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-gold-dark)]">
                  {product.shop}
                </span>
                <span className="text-sm font-serif italic text-[var(--color-slate)]">
                  {product.price}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-medium text-[var(--color-charcoal)] group-hover:text-[var(--color-rose-dark)] transition-colors leading-tight">
                {product.name}
              </h3>
            </div>
          </motion.div>
        ))}
        <div className="flex-none w-10 sm:w-20" />
      </div>

      {/* Aesthetic line detail to ground the section */}
      <div className="absolute bottom-24 left-0 w-full h-[1px] bg-[var(--color-mist)] opacity-60" />
    </section>
  );
}

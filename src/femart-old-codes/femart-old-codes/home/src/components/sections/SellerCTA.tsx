"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Smartphone, ShieldCheck, ArrowRight } from "lucide-react";

export default function SellerCTA({ onOpenSell }: { onOpenSell: () => void }) {
  return (
    <section className="snap-section bg-[var(--color-cream)] flex flex-col justify-center relative overflow-hidden py-16 sm:py-0">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full blur-[150px] -z-10"
        style={{ background: "radial-gradient(circle, var(--color-blush), transparent)" }} />

      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">
          {/* Left — Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-blush)] text-[var(--color-rose-dark)] text-xs sm:text-sm font-semibold mb-6 sm:mb-8">
              <Sparkles className="w-3.5 h-3.5" /> Join 500+ Female Founders
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[var(--color-charcoal)] mb-6 sm:mb-8 leading-[1.1]">
              Launch your own
              <br />
              <span className="text-gradient-rose italic">digital atelier</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-[var(--color-slate)] mb-8 sm:mb-12 max-w-lg leading-relaxed">
              Femart gets you online in minutes. No complex checkout flows — just you, your creations, and your community.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={onOpenSell}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 text-white rounded-full font-semibold text-sm sm:text-base shadow-rose hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #C08B7B, #C9A96E)" }}
              >
                Create Your Shop
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white border border-[var(--color-mist)] text-[var(--color-charcoal)] rounded-full font-semibold text-sm sm:text-base hover:border-[var(--color-rose-light)] transition-all duration-300 shadow-elegant">
                See a Demo
              </button>
            </div>
          </motion.div>

          {/* Right — Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              { icon: Zap, title: "Instant Setup", desc: "Go live in under 5 minutes", accent: "from-[#C9A96E] to-[#E0C994]" },
              { icon: Smartphone, title: "Mobile-First", desc: "Manage everything on the go", accent: "from-[#C08B7B] to-[#D4A99A]" },
              { icon: ShieldCheck, title: "WhatsApp Sales", desc: "Sell through direct conversation", accent: "from-[#8BA888] to-[#A8C5A5]" },
              { icon: Sparkles, title: "Premium Profile", desc: "Beautiful, branded shop pages", accent: "from-[#B08D4F] to-[#C9A96E]" },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 bg-white rounded-2xl sm:rounded-[1.5rem] shadow-elegant border border-[var(--color-mist)]/40 hover:shadow-lifted transition-all duration-300 group"
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br ${feature.accent} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 text-white group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--color-charcoal)] mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--color-slate)] leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

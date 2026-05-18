"use client";

import { motion } from "framer-motion";
import { ShieldCheck, MessageSquare, UserCheck } from "lucide-react";

export default function TrustSection() {
  const values = [
    {
      icon: UserCheck,
      title: "Women-Led, Always",
      desc: "Every atelier on Femart is founded and run by a female entrepreneur — no exceptions.",
      gradient: "from-[#C08B7B] to-[#D4A99A]",
    },
    {
      icon: MessageSquare,
      title: "Direct Connection",
      desc: "No middlemen, no carts. Chat directly with the maker to personalise your order via WhatsApp.",
      gradient: "from-[#C9A96E] to-[#E0C994]",
    },
    {
      icon: ShieldCheck,
      title: "Verified & Trusted",
      desc: "We handpick every shop ensuring a safe, authentic, and premium discovery experience.",
      gradient: "from-[#8BA888] to-[#A8C5A5]",
    },
  ];

  return (
    <section className="snap-section bg-white flex flex-col justify-center py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-sage)] mb-3 block">
              Our Promise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-charcoal)]">
              Why Femart
            </h2>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-6 sm:mb-8 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-charcoal)] mb-3 sm:mb-4">
                {item.title}
              </h3>
              <p className="text-[var(--color-slate)] leading-relaxed text-sm sm:text-base lg:text-lg max-w-xs mx-auto">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

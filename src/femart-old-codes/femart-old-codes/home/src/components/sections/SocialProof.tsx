"use client";

import { motion } from "framer-motion";

export default function SocialProof() {
  const stats = [
    { label: "Active Ateliers", value: "500+" },
    { label: "Artisan Products", value: "12k+" },
    { label: "Happy Collectors", value: "50k+" },
    { label: "Direct Connections", value: "100k+" },
  ];

  return (
    <section
      className="snap-section flex flex-col justify-center overflow-hidden relative"
      style={{ background: "linear-gradient(135deg, #C08B7B 0%, #B08D4F 50%, #C9A96E 100%)" }}
    >
      {/* Ambient texture */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />

      <div className="container mx-auto px-5 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60 mb-3 block">
            The Numbers
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-serif font-bold text-white tracking-tight leading-tight">
            A Thriving
            <br />
            Community
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <span className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-2 sm:mb-3 tabular-nums">
                {stat.value}
              </span>
              <span className="text-white/50 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection({ onOpenSell }: { onOpenSell: () => void }) {
  return (
    <section className="snap-section relative bg-[var(--color-charcoal)] flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Image with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/hero-bg.png" 
          alt="Artisan at work" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-charcoal)] via-transparent to-[var(--color-charcoal)]" />
      </motion.div>

      {/* Decorative Oversized Brand Typography (Background Layer) */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.04, y: 0 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <span className="text-[25vw] font-serif font-black tracking-tighter text-white">femart</span>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          {/* Brand Motto & Header Group */}
          <div className="mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="flex flex-col items-center"
            >
              <h2 className="text-white text-[10px] sm:text-xs font-bold tracking-[0.5em] uppercase mb-6 sm:mb-8 opacity-70">
                Founded by Women <span className="mx-3 text-[var(--color-gold)]">•</span> Crafted for the Soul
              </h2>
              
              <div className="relative inline-block group">
                <h1 className="text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] font-serif font-bold text-white tracking-tighter leading-none mb-4 transition-transform duration-700 group-hover:scale-[1.02]">
                  femart<span className="text-[var(--color-rose)]">.</span>
                </h1>
                {/* Typographic Accent Line */}
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "80%" }}
                  transition={{ duration: 1.5, delay: 1.2 }}
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold-light)] to-transparent opacity-40" 
                />
              </div>
            </motion.div>
          </div>

          {/* Core Subtitle / Description */}
          <p className="text-lg sm:text-2xl md:text-3xl text-[var(--color-mist)]/80 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed font-light tracking-wide px-4">
            A cinematic marketplace for the world&apos;s most <span className="text-white font-medium italic">inspiring</span> female founders and their handcrafted collections.
          </p>

          {/* Action CTAs: The "Choosy" Path Selection */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto"
            >
              <button className="w-full sm:w-auto px-12 py-5 gradient-rose text-white rounded-full font-bold text-lg shadow-rose hover:shadow-[0_25px_50px_-12px_rgba(192,139,123,0.5)] transition-all duration-500 flex items-center justify-center gap-3 group">
                Shop Unique Crafts
                <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12 group-hover:scale-110" />
              </button>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                <span className="text-[10px] font-bold tracking-widest text-[var(--color-rose-light)] uppercase">Discover 500+ curated ateliers</span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto"
            >
              <button 
                onClick={onOpenSell}
                className="w-full sm:w-auto px-12 py-5 glass text-white rounded-full font-bold text-lg hover:bg-white hover:text-[var(--color-charcoal)] transition-all duration-500 flex items-center justify-center gap-3 group border-white/20"
              >
                Launch Your Brand
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </button>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Join the movement • Rent your subdomain</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Floating Ambient Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            x: [0, 10, 0],
            rotate: [0, 5, 0] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[5%] w-40 h-40 border border-white/5 rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            x: [0, -15, 0],
            rotate: [0, -8, 0] 
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[8%] w-64 h-64 border border-white/5 rounded-full"
        />
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/30">The Discovery Starts Here</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/20 via-[var(--color-gold-light)]/40 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full bg-white/60 shadow-[0_0_10px_white]"
          />
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { ShieldCheck, Layers, Truck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface QualityPromiseProps {
  currency: string;
  theme: "basic" | "premium" | "elegant";
}

export function QualityPromise({ currency, theme }: QualityPromiseProps) {
  const features = [
    {
      icon: <ShieldCheck className="size-6 text-[var(--theme-gold)]" strokeWidth={1.5} />,
      title: "Quality Promise",
      description: "Each piece is curated with meticulous attention to detail. We partner with artisans who share our commitment to quality and sustainability.",
      bg: "bg-amber-500/5",
      border: "border-amber-500/10"
    },
    {
      icon: <Layers className="size-6 text-indigo-500" strokeWidth={1.5} />,
      title: "Materials",
      description: "Premium Grade Materials. Hand-finished details. Gentle wash recommended to preserve the artisanal integrity of the fabric.",
      bg: "bg-indigo-500/5",
      border: "border-indigo-500/10"
    },
    {
      icon: <Truck className="size-6 text-emerald-500" strokeWidth={1.5} />,
      title: "Delivery",
      description: `Complimentary shipping on orders over ${currency}10,000. Our dedicated logistics team ensures white-glove handling 24/7.`,
      bg: "bg-emerald-500/5",
      border: "border-emerald-500/10"
    }
  ];

  return (
    <div className="w-full py-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1",
              feature.bg,
              feature.border,
              "hover:bg-white"
            )}
          >
            <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-white shadow-sm transition-transform duration-500 group-hover:scale-110">
              {feature.icon}
            </div>
            
            <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--foreground)]">
              {feature.title}
            </h3>
            
            <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]/80">
              {feature.description}
            </p>

            {/* Decorative Sparkle */}
            <div className="absolute -bottom-2 -right-2 opacity-0 transition-opacity duration-500 group-hover:opacity-10">
               <Sparkles className="size-16 text-[var(--foreground)]" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

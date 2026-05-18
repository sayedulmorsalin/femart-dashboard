"use client";

import { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import { useShopConfig } from "@/lib/shop/shop-context";
import type { ThemedAnnouncementBarProps } from "@/themes/types";

export function ElegantAnnouncementBar({}: ThemedAnnouncementBarProps) {
  const config = useShopConfig();
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible || (config?.announcement && !config.announcement.enabled)) return null;
  const pad = (n: number) => n.toString().padStart(2, "0");
  const text = config?.announcement?.text || "Complimentary Gift Wrapping on Orders Above ৳5,000";

  return (
    <div className="relative z-50 bg-[#FDF9F6] border-b border-primary/5 text-primary">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
        <Sparkles className="size-3 text-[var(--theme-gold)]" />
        <span className="font-bold">{text}</span>
        <span className="hidden sm:inline opacity-30">|</span>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[10px] text-muted-foreground">Ends in:</span>
          <div className="flex gap-1.5">
            {[{ value: pad(timeLeft.hours), label: "H" }, { value: pad(timeLeft.minutes), label: "M" }, { value: pad(timeLeft.seconds), label: "S" }].map((item) => (
              <div key={item.label}><span className="tabular-nums">{item.value}{item.label}</span></div>
            ))}
          </div>
        </div>
        <button onClick={() => setIsVisible(false)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-secondary" aria-label="Close announcement">
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

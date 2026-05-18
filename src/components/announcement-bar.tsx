"use client";

// ─── Theme-Aware Announcement Bar ──────────────────────────────────────
// Reads shop config for announcement text and theme variant for styling.

import { useState, useEffect } from "react";
import { X, Zap, Sparkles, Crown } from "lucide-react";
import { useShopConfig } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";

export function AnnouncementBar() {
  const config = useShopConfig();
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Respect shop config
  if (!isVisible || (config?.announcement && !config.announcement.enabled)) return null;

  const pad = (n: number) => n.toString().padStart(2, "0");
  const text = config?.announcement?.text || "Up to 20% Off New Collections";
  const variant = theme.components.announcement.style;

  // ── Variant Styles ──
  const variantStyles = {
    solid: "bg-primary text-primary-foreground",
    minimal: "bg-[var(--theme-footer-bg)] text-[var(--theme-footer-text)]",
    elegant: "bg-transparent border-b border-border text-foreground",
  };

  const iconMap = {
    solid: Zap,
    minimal: Crown,
    elegant: Sparkles,
  };

  const Icon = iconMap[variant];

  return (
    <div className={`relative z-50 ${variantStyles[variant]}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
        <Icon className={`size-3 ${variant === "elegant" ? "text-[var(--theme-gold)]" : "text-accent"}`} />
        <span className="font-bold">
          {text}
        </span>
        <span className="hidden sm:inline opacity-30">|</span>
        <div className="flex items-center gap-2">
          <span className={`hidden sm:inline text-[10px] ${variant === "elegant" ? "text-muted-foreground" : "opacity-60"}`}>Ends in:</span>
          <div className="flex gap-1.5">
            {[
              { value: pad(timeLeft.hours), label: "H" },
              { value: pad(timeLeft.minutes), label: "M" },
              { value: pad(timeLeft.seconds), label: "S" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-1"
              >
                <span className="tabular-nums">
                  {item.value}{item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors ${
            variant === "elegant" ? "hover:bg-secondary" : "hover:bg-white/20"
          }`}
          aria-label="Close announcement"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

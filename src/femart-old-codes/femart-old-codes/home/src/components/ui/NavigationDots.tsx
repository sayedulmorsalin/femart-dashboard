"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface NavDotsProps {
  sectionCount: number;
  containerId: string;
}

export default function NavigationDots({ sectionCount, containerId }: NavDotsProps) {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const handleScroll = () => {
      const scrollY = container.scrollTop;
      const height = container.clientHeight;
      const index = Math.round(scrollY / height);
      setActiveSection(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [containerId]);

  const scrollToSection = (index: number) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.scrollTo({
      top: index * container.clientHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
      {Array.from({ length: sectionCount }).map((_, i) => (
        <button
          key={i}
          onClick={() => scrollToSection(i)}
          className={cn(
            "w-2.5 h-2.5 rounded-full transition-all duration-500 border-[1.5px]",
            activeSection === i
              ? "bg-[var(--color-rose)] border-[var(--color-rose)] scale-[1.6] shadow-[0_0_12px_rgba(192,139,123,0.5)]"
              : "bg-white/20 border-white/30 hover:bg-[var(--color-rose-light)]/40 hover:border-[var(--color-rose-light)]"
          )}
          aria-label={`Go to section ${i + 1}`}
        />
      ))}
    </div>
  );
}

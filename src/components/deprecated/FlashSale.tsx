"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { flashSaleProducts } from "@/data/products";
import ProductCard from "./ProductCard";

function useCountdown(targetHours = 5) {
  const [timeLeft, setTimeLeft] = useState({
    hours: targetHours,
    minutes: 23,
    seconds: 47,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  

  return timeLeft;
}

function TimerBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="timer-block">{String(value).padStart(2, "0")}</div>
      <span className="text-white/75 text-[9px] font-bold mt-1.5 uppercase tracking-widest">{label}</span>
    </div>
  );
}

export default function FlashSale() {
  const { hours, minutes, seconds } = useCountdown(5);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 mb-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header with Gorgeous Light Purple Gradient */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ background: "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 60%, #c084fc 100%)" }}
        >
          <div className="flex items-center gap-3">
            <Zap size={22} className="text-yellow-300 fill-yellow-300 animate-pulse" />
            <span className="text-white font-black text-xl tracking-tight">FLASH SALE</span>
            <div className="w-px h-6 bg-white/30 mx-1" />
            <div className="flex items-center gap-1.5">
              <TimerBlock value={hours} label="hours" />
              <span className="text-white font-black text-lg mb-4">:</span>
              <TimerBlock value={minutes} label="mins" />
              <span className="text-white font-black text-lg mb-4">:</span>
              <TimerBlock value={seconds} label="secs" />
            </div>
          </div>
          <a
            href="#"
            className="text-white text-xs font-extrabold underline underline-offset-4 hover:text-yellow-200 transition-colors"
          >
            See All Offers →
          </a>
        </div>

        {/* Product Strip using direct ProductCard components for absolute consistency */}
        <div className="scroll-strip p-4">
          {flashSaleProducts.map((product) => (
            <div
              key={product.id}
              className="flash-card"
              id={`flash-product-${product.id}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

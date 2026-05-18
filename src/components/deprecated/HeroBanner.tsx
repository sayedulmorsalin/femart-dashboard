"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Flash Sale",
    subtitle: "Up to 70% OFF on Electronics",
    cta: "Shop Now",
    bg: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 50%, #c4b5fd 100%)",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=80",
    badge: "LIMITED TIME",
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Latest Fashion Collection 2026",
    cta: "Explore",
    bg: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
    badge: "JUST IN",
  },
  {
    id: 3,
    title: "Best Deals",
    subtitle: "Home & Living Up to 50% Off",
    cta: "View Deals",
    bg: "linear-gradient(135deg, #10b981 0%, #059669 50%, #0d9488 100%)",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
    badge: "TOP PICKS",
  },
];

const minibanners = [
  {
    id: 1,
    title: "Free Shipping",
    subtitle: "On orders ৳999+",
    bg: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    icon: "🚚",
  },
  {
    id: 2,
    title: "Daily Vouchers",
    subtitle: "Claim up to ৳500 off",
    bg: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
    icon: "🎫",
  },
  {
    id: 3,
    title: "New User Gift",
    subtitle: "Get ৳200 coupon",
    bg: "linear-gradient(135deg, #be185d 0%, #db2777 100%)",
    icon: "🎁",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((idx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const next = useCallback(() => goToSlide((current + 1) % slides.length), [current, goToSlide]);
  const prev = useCallback(() => goToSlide((current - 1 + slides.length) % slides.length), [current, goToSlide]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 py-3">
      <div className="flex gap-3">
        {/* Main Slider */}
        <div className="relative flex-1 rounded-xl overflow-hidden shadow-lg" style={{ minHeight: "360px", maxHeight: "420px" }}>
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="absolute inset-0 flex items-center"
              style={{
                background: slide.bg,
                opacity: idx === current ? 1 : 0,
                transform: idx === current ? "scale(1)" : "scale(1.02)",
                transition: "opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                pointerEvents: idx === current ? "auto" : "none",
              }}
            >
              {/* Background image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              {/* Content */}
              <div className="hero-slide-content relative z-10">
                <span className="hero-slide-badge inline-block bg-yellow-400 text-black font-black uppercase shadow-sm">
                  {slide.badge}
                </span>
                <h2 className="hero-slide-title text-white drop-shadow-md">
                  {slide.title}
                </h2>
                <p className="hero-slide-subtitle text-white/95 drop-shadow">
                  {slide.subtitle}
                </p>
                <button className="hero-slide-button bg-white text-purple-700 font-extrabold shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200">
                  {slide.cta} →
                </button>
              </div>
            </div>
          ))}

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
          >
            <ChevronLeft size={18} className="text-gray-700" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
          >
            <ChevronRight size={18} className="text-gray-700" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: idx === current ? "24px" : "8px",
                  height: "8px",
                  background: idx === current ? "#fff" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Mini Banners - Desktop only */}
        <div className="hidden lg:flex flex-col gap-3 w-52 shrink-0">
          {minibanners.map((banner) => (
            <div
              key={banner.id}
              className="flex-1 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform shadow-md flex items-center px-4 gap-3"
              style={{ background: banner.bg, minHeight: "86px" }}
            >
              <span className="text-3xl">{banner.icon}</span>
              <div>
                <p className="text-white font-bold text-sm leading-tight">{banner.title}</p>
                <p className="text-white/75 text-xs mt-0.5">{banner.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

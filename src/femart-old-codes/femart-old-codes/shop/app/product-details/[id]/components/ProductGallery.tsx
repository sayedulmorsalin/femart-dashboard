"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, getMediaUrl } from "@/lib/utils";

// ── Shared Gallery State Hook ──
export function useGalleryState(images: string[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  return { activeIndex, setActiveIndex, isZoomed, setIsZoomed, zoomPos, setZoomPos, totalImages: images.length };
}

export type GalleryState = ReturnType<typeof useGalleryState>;

// ──────────────────────// GALLERY THUMBNAILS — Vertical strip for desktop grid column
// ─────────────────────────────────────────────────────────────────────────
interface GalleryThumbnailsProps {
  images: string[];
  state: GalleryState;
  theme: "basic" | "premium" | "elegant";
}

export function GalleryThumbnails({ images, state, theme }: GalleryThumbnailsProps) {
  const { activeIndex, setActiveIndex } = state;

  if (images.length <= 1) return <div className="hidden lg:block" />;

  // We limit to 3 thumbnails to match the user's specific request for a balanced look
  const displayImages = images.slice(0, 3);

  return (
    <div className="hidden lg:flex flex-col gap-4 h-full">
      {displayImages.map((img, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "relative w-full flex-1 overflow-hidden transition-all duration-700",
              // Basic
              theme === "basic" && cn(
                "rounded-xl",
                isActive
                  ? "ring-2 ring-[var(--primary)] ring-offset-2 ring-offset-[var(--background)] shadow-lg opacity-100 scale-[1.02]"
                  : "opacity-40 hover:opacity-100 ring-1 ring-[var(--border)]"
              ),
              // Premium
              theme === "premium" && cn(
                "rounded-lg",
                isActive
                  ? "ring-1 ring-[var(--theme-gold)] shadow-2xl opacity-100 scale-[1.02]"
                  : "opacity-30 hover:opacity-100 ring-1 ring-white/10"
              ),
              // Elegant
              theme === "elegant" && cn(
                "rounded-none",
                isActive
                  ? "ring-1 ring-[var(--foreground)]/40 opacity-100"
                  : "opacity-30 hover:opacity-100 ring-px ring-[var(--border)]"
              ),
            )}
          >
            <img src={getMediaUrl(img)} alt="" className="size-full object-cover" loading="lazy" />
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// GALLERY MAIN IMAGE — Large product image with zoom for desktop
// ─────────────────────────────────────────────────────────────────────────
interface GalleryMainProps {
  images: string[];
  title: string;
  badge?: string;
  state: GalleryState;
  theme: "basic" | "premium" | "elegant";
}

export function GalleryMain({ images, title, state, theme }: GalleryMainProps) {
  const { activeIndex, isZoomed, setIsZoomed, zoomPos, setZoomPos } = state;
  const mainRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  }, [setZoomPos]);

  return (
    <div className="hidden lg:block">
      <div className="relative group/gallery">
        <div
          ref={mainRef}
          className={cn(
            "relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-[var(--secondary)]/10 transition-all duration-700",
            theme === "basic" && "rounded-3xl shadow-2xl",
            theme === "premium" && "rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-white/10",
            theme === "elegant" && "rounded-none"
          )}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={getMediaUrl(images[activeIndex])}
              alt={`${title} - Image ${activeIndex + 1}`}
              initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="size-full object-cover"
              style={{
                transform: isZoomed ? "scale(2)" : "scale(1)",
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              }}
            />
          </AnimatePresence>

          {/* Premium: Cinematic Overlay */}
          {theme === "premium" && (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 border-[20px] border-white/5 pointer-events-none" />
            </>
          )}

          {/* Elegant: Subtle Vignette */}
          {theme === "elegant" && (
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.05)]" />
          )}
        </div>

        {/* Decorative corner elements for Premium */}
        {theme === "premium" && (
          <div className="absolute -inset-4 border border-[var(--theme-gold)]/10 rounded-[2rem] pointer-events-none -z-10 transition-all duration-700 group-hover/gallery:-inset-6" />
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// GALLERY MOBILE — Swipeable carousel with auto-swipe & thumbnails
// ─────────────────────────────────────────────────────────────────────────
interface GalleryMobileProps {
  images: string[];
  title: string;
  badge?: string;
  state: GalleryState;
  theme: "basic" | "premium" | "elegant";
}

export function GalleryMobile({ images, title, state, theme }: GalleryMobileProps) {
  const { activeIndex, setActiveIndex } = state;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAutoSwiping, setIsAutoSwiping] = useState(images.length > 1);

  // Auto-swipe logic
  useEffect(() => {
    if (!isAutoSwiping || images.length <= 1) return;
    
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % images.length;
      setActiveIndex(nextIndex);
      
      if (scrollRef.current) {
        const itemWidth = scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: nextIndex * itemWidth,
          behavior: "smooth"
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex, images.length, isAutoSwiping, setActiveIndex]);

  const handleScrollSnap = useCallback(() => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const itemWidth = scrollRef.current.offsetWidth;
    const newIndex = Math.round(scrollLeft / itemWidth);
    
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
      // Stop auto-swipe on manual interaction
      setIsAutoSwiping(false);
    }
  }, [activeIndex, setActiveIndex]);

  const scrollToImage = (index: number) => {
    setIsAutoSwiping(false);
    setActiveIndex(index);
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="lg:hidden -mx-6 sm:-mx-10">
      <div className="relative">
        {/* Main Swipeable Area */}
        <div
          ref={scrollRef}
          onScroll={handleScrollSnap}
          onTouchStart={() => setIsAutoSwiping(false)}
          className="flex snap-x snap-mandatory overflow-x-auto"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full flex-shrink-0 snap-center">
              <div className={cn(
                "relative aspect-[4/5] overflow-hidden bg-[var(--secondary)]/10",
                theme === "basic" && "rounded-none",
                theme === "premium" && "rounded-none",
                theme === "elegant" && "rounded-none"
              )}>
                <img src={getMediaUrl(img)} alt={`${title} - ${i + 1}`} className="size-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Counter Badge */}
        <div className="absolute top-6 right-6 z-20 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-[9px] font-bold text-white tabular-nums tracking-widest">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      {/* Mobile Clickable Thumbnails (below main image) */}
      <div className="mt-6 px-6 sm:px-10">
        <div className="flex gap-3 overflow-x-auto pb-2 justify-center" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => scrollToImage(i)}
              className={cn(
                "relative aspect-[3/4] w-16 flex-shrink-0 overflow-hidden transition-all duration-500",
                i === activeIndex 
                  ? "ring-2 ring-[var(--foreground)] opacity-100 scale-105" 
                  : "opacity-40 ring-1 ring-[var(--border)]"
              )}
            >
              <img src={getMediaUrl(img)} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

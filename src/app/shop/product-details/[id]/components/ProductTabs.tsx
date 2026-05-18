"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductTabsProps {
  description: string;
  currency: string;
  theme: "basic" | "premium" | "elegant";
}

const TABS_CONFIG = {
  basic: [
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews" },
  ],
  premium: [
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews" },
  ],
  elegant: [
    { id: "details", label: "Details" },
    { id: "reviews", label: "Reviews" },
  ],
};

function getTabContent(tabId: string, description: string, currency: string): string {
  switch (tabId) {
    case "description":
    case "details":
      return description || "No description available for this product.";
    case "quality":
      return "Each piece is curated with meticulous attention to detail. We partner with artisans who share our commitment to quality and sustainability. Our rigorous inspection ensures that every thread meets our boutique standards.";
    case "materials":
      return "Premium Grade Materials\nHand-finished details\nGentle wash recommended to preserve the artisanal integrity of the fabric.";
    case "delivery":
    case "shipping":
      return `Complimentary shipping on orders over ${currency}10,000. Our dedicated logistics team ensures white-glove handling. Our support team is available 24/7 for any inquiries regarding your shipment.`;
    case "reviews":
      return "Customer reviews will be displayed here. Be the first to share your experience with this piece.";
    default:
      return "";
  }
}

export function ProductTabs({ description, currency, theme }: ProductTabsProps) {
  const tabs = TABS_CONFIG[theme];
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [openAccordion, setOpenAccordion] = useState<string | null>(tabs[0].id);

  // Elegant theme uses accordion
  if (theme === "elegant") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="space-y-0 border-t border-[var(--border)]/30"
      >
        {tabs.map((tab) => {
          const isOpen = openAccordion === tab.id;
          const content = getTabContent(tab.id, description, currency);
          return (
            <div key={tab.id} className="border-b border-[var(--border)]/30">
              <button
                onClick={() => setOpenAccordion(isOpen ? null : tab.id)}
                className="flex w-full items-center justify-between py-6 text-left transition-all hover:pl-2"
              >
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--foreground)]">
                  {tab.label}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 text-[var(--muted-foreground)]/40 transition-transform duration-700",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-sm leading-relaxed text-[var(--muted-foreground)] italic font-serif opacity-80">
                      {content}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    );
  }

  // Basic & Premium use tabs
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="space-y-10"
    >
      {/* Tab Headers */}
      <div className={cn(
        "flex gap-8 border-b",
        theme === "basic" ? "border-[var(--border)]" : "border-[var(--border)]/20"
      )}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative pb-4 text-[10px] font-bold uppercase tracking-[0.3em] transition-all",
                isActive ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]/40 hover:text-[var(--foreground)]"
              )}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-0.5",
                    theme === "basic" ? "bg-[var(--primary)]" : "bg-[var(--theme-gold)]"
                  )}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <div className={cn(
            "text-base leading-relaxed max-w-2xl",
            theme === "basic" ? "text-[var(--muted-foreground)]" : "text-[var(--muted-foreground)]/80 italic font-serif"
          )}>
            {getTabContent(activeTab, description, currency).split('\n').map((line, i) => (
              <p key={i} className="mb-4">{line}</p>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

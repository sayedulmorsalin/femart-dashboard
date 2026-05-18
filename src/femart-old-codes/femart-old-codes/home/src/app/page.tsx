"use client";

import { useState } from "react";

import HeroSection from "@/components/sections/HeroSection";
import FeaturedShops from "@/components/sections/FeaturedShops";
import TrendingShops from "@/components/sections/TrendingShops";
import NewShops from "@/components/sections/NewShops";
import ProductCarousel from "@/components/sections/ProductCarousel";
import Categories from "@/components/sections/Categories";
import TrustSection from "@/components/sections/TrustSection";
import SellerCTA from "@/components/sections/SellerCTA";
import SocialProof from "@/components/sections/SocialProof";
import FooterSection from "@/components/sections/FooterSection";
import Navbar from "@/components/ui/Navbar";
import NavigationDots from "@/components/ui/NavigationDots";

export default function Home() {
  const [isSellOpen, setIsSellOpen] = useState(false);

  const sections = [
    <HeroSection key="hero" onOpenSell={() => setIsSellOpen(true)} />,
    <FeaturedShops key="featured" />,
    <TrendingShops key="trending" />,
    <NewShops key="new" />,
    <ProductCarousel key="products" />,
    <Categories key="categories" />,
    <TrustSection key="trust" />,
    <SellerCTA key="seller" onOpenSell={() => setIsSellOpen(true)} />,
    <SocialProof key="proof" />,
    <FooterSection key="footer" />,
  ];

  return (
    <main id="main-container" className="snap-container">
      {/* Navigation Indicators */}
      <NavigationDots sectionCount={sections.length} containerId="main-container" />

      {/* Floating Navbar */}
      <Navbar isSellOpen={isSellOpen} setIsSellOpen={setIsSellOpen} />

      {/* Sections */}
      {sections}
    </main>
  );
}

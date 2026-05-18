import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import CategoryIcons from "@/components/CategoryIcons";
import VoucherStrip from "@/components/VoucherStrip";
import FlashSale from "@/components/FlashSale";
import PromoBanners from "@/components/PromoBanners";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Sticky Top Navigation */}
      <Navbar />

      <main>
        {/* Hero Banner Slider */}
        <HeroBanner />

        {/* Category Icons */}
        <CategoryIcons />

        {/* Vouchers */}
        <VoucherStrip />

        {/* Flash Sale */}
        <FlashSale />

        {/* Promo Banners */}
        <PromoBanners />

        {/* "Just For You" Product Grid */}
        <ProductSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Search, ShoppingBag, Store, X, ChevronRight, ShieldCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ isSellOpen, setIsSellOpen }: { isSellOpen: boolean, setIsSellOpen: (val: boolean) => void }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState<"products" | "shops">("products");
  const [isScrolled, setIsScrolled] = useState(false);
  const [navTheme, setNavTheme] = useState<"light" | "dark">("dark");

  // Sell Form State
  const [sellForm, setSellForm] = useState({
    name: "",
    phone: "",
    shopName: "",
    category: "fashion",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: "-10% 0px -85% 0px",
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const section = entry.target as HTMLElement;
          const isDark = section.classList.contains("bg-[var(--color-charcoal)]") || 
                         section.classList.contains("bg-charcoal") ||
                         section.getAttribute("data-theme") === "dark";
          setNavTheme(isDark ? "dark" : "light");
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleSellSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { db } = await import("@/lib/firebase");
      const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");
      
      await addDoc(collection(db, "seller_requests"), {
        ...sellForm,
        subdomain: `${sellForm.shopName.toLowerCase().replace(/\s+/g, "-")}.femart.com`,
        status: "pending",
        createdAt: serverTimestamp()
      });
      
      setSubmitSuccess(true);
      setTimeout(() => {
        setIsSellOpen(false);
        setSubmitSuccess(false);
        setSellForm({ name: "", phone: "", shopName: "", category: "fashion", description: "" });
      }, 2000);
    } catch (error) {
      console.error("Error submitting request:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "py-4 bg-white/95 backdrop-blur-xl shadow-elegant border-b border-charcoal/5" 
        : "py-6 sm:py-8 bg-transparent"
    }`}>
      <div className="container mx-auto px-6 lg:px-10 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <span className={`text-2xl sm:text-3xl font-serif font-black tracking-tight cursor-pointer transition-colors duration-500 ${
            isScrolled || navTheme === "light" ? "text-[var(--color-charcoal)]" : "text-white"
          }`}>
            femart<span className="text-[var(--color-rose)]">.</span>
          </span>
        </div>

        {/* Right Actions & Integrated Search */}
        <div className="flex items-center gap-4 sm:gap-8">
          {/* Desktop Search Trigger */}
          <button 
            onClick={() => setIsSearchOpen(true)}
            className={`hidden md:flex items-center gap-3 px-5 py-2 rounded-full border transition-all duration-300 ${
              isScrolled || navTheme === "light"
                ? "border-charcoal/20 bg-charcoal/5 text-charcoal hover:bg-charcoal/10" 
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Search className="w-4 h-4" />
            <span className="text-sm font-bold">Search...</span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className={`md:hidden p-2 transition-colors ${
                isScrolled || navTheme === "light" ? "text-charcoal" : "text-white"
              }`}
            >
              <Search className="w-6 h-6" />
            </button>

            <button className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 border ${
              isScrolled || navTheme === "light"
                ? "border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-white" 
                : "border-white/40 text-white hover:bg-white hover:text-charcoal"
            }`}>
              Shop
            </button>
            
            {/* The "Sell" Button */}
            <button 
              onClick={() => setIsSellOpen(true)}
              className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
              isScrolled 
                ? "bg-[var(--color-charcoal)] text-[var(--color-cream)] hover:shadow-xl" 
                : navTheme === "dark"
                  ? "gradient-rose text-white shadow-rose"
                  : "bg-[var(--color-charcoal)] text-white hover:bg-black"
            }`}>
              Sell
            </button>
          </div>
        </div>
      </div>

      {/* Sell Overlay - Cinematic Fullscreen */}
      <AnimatePresence>
        {isSellOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-[70] bg-[var(--color-charcoal)] overflow-y-auto no-scrollbar flex flex-col text-white"
          >
            <div className="container mx-auto px-6 py-8 h-full flex flex-col">
              {/* Header - Matches Search */}
              <div className="flex justify-between items-center mb-16 sm:mb-24">
                <span className="text-2xl font-serif font-bold text-white">
                  femart<span className="text-[var(--color-rose)]">.</span>
                </span>
                <button 
                  onClick={() => setIsSellOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-8 h-8 text-white" />
                </button>
              </div>

              <div className="max-w-3xl mx-auto w-full pb-20">
                {submitSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-8">
                      <ShieldCheck className="w-12 h-12" />
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4">Request Received</h2>
                    <p className="text-white/40 text-lg sm:text-xl font-light">
                      We&apos;ve sent your details to our curators. <br /> Expect a WhatsApp message shortly.
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-16 sm:space-y-24">
                    {/* Hero Header for Form */}
                    <div>
                      <h2 className="text-5xl sm:text-7xl font-serif font-bold mb-6 tracking-tight">
                        Start your <span className="text-gradient-rose italic">legacy.</span>
                      </h2>
                      <p className="text-white/40 text-lg sm:text-xl max-w-xl font-light">
                        Join 500+ female founders who have turned their passion into a premium digital brand.
                      </p>
                    </div>

                    <form onSubmit={handleSellSubmit} className="grid gap-12 sm:gap-16">
                      <div className="grid sm:grid-cols-2 gap-12">
                        <div className="group">
                          <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-4 group-focus-within:text-[var(--color-rose)] transition-colors">Founder Name</label>
                          <input 
                            required
                            type="text" 
                            placeholder="Sarah J. Mitchell"
                            className="w-full text-2xl sm:text-3xl font-serif bg-transparent border-none p-0 outline-none focus:ring-0 placeholder:text-white/5 text-white"
                            value={sellForm.name}
                            onChange={(e) => setSellForm({...sellForm, name: e.target.value})}
                          />
                          <div className="h-[1px] w-full bg-white/10 mt-4 group-focus-within:bg-[var(--color-rose)] transition-colors" />
                        </div>

                        <div className="group">
                          <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-4 group-focus-within:text-[var(--color-rose)] transition-colors">WhatsApp Number</label>
                          <input 
                            required
                            type="tel" 
                            placeholder="+880 1XXX XXXXXX"
                            className="w-full text-2xl sm:text-3xl font-serif bg-transparent border-none p-0 outline-none focus:ring-0 placeholder:text-white/5 text-white"
                            value={sellForm.phone}
                            onChange={(e) => setSellForm({...sellForm, phone: e.target.value})}
                          />
                          <div className="h-[1px] w-full bg-white/10 mt-4 group-focus-within:bg-[var(--color-rose)] transition-colors" />
                        </div>
                      </div>

                      <div className="group">
                        <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-4 group-focus-within:text-[var(--color-gold)] transition-colors">Desired Shop Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Artisan Bloom"
                          className="w-full text-4xl sm:text-5xl font-serif bg-transparent border-none p-0 outline-none focus:ring-0 placeholder:text-white/5 text-white"
                          value={sellForm.shopName}
                          onChange={(e) => setSellForm({...sellForm, shopName: e.target.value})}
                        />
                        <div className="h-[1px] w-full bg-white/10 mt-4 group-focus-within:bg-[var(--color-gold)] transition-colors" />
                        {sellForm.shopName && (
                          <motion.p 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 text-sm text-[var(--color-gold-light)] font-medium italic"
                          >
                            Claimed URL: <span className="underline decoration-gold/30 underline-offset-4">{sellForm.shopName.toLowerCase().replace(/\s+/g, "-")}.femart.com</span>
                          </motion.p>
                        )}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-12 items-end">
                        <div className="group">
                          <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-4">Curated Category</label>
                          <select 
                            className="w-full text-xl sm:text-2xl font-serif bg-transparent border-none p-0 outline-none focus:ring-0 text-white appearance-none cursor-pointer"
                            value={sellForm.category}
                            onChange={(e) => setSellForm({...sellForm, category: e.target.value})}
                          >
                            <option value="fashion" className="bg-charcoal">Fashion & Lifestyle</option>
                            <option value="handmade" className="bg-charcoal">Handmade Crafts</option>
                            <option value="jewelry" className="bg-charcoal">Jewelry & Accessories</option>
                            <option value="home" className="bg-charcoal">Home Decor</option>
                            <option value="art" className="bg-charcoal">Fine Art</option>
                          </select>
                          <div className="h-[1px] w-full bg-white/10 mt-4" />
                        </div>

                        <button 
                          disabled={isSubmitting}
                          className="group relative h-16 sm:h-20 w-full overflow-hidden rounded-2xl bg-white text-charcoal font-bold text-lg transition-all active:scale-95 disabled:opacity-50"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-rose)] to-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <span className="relative z-10 group-hover:text-white transition-colors flex items-center justify-center gap-3">
                            {isSubmitting ? "Sending Application..." : "Submit Brand Concept"}
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                          </span>
                        </button>
                      </div>

                      <div className="group">
                        <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-4 group-focus-within:text-white/60 transition-colors">The Story Behind Your Brand</label>
                        <textarea 
                          required
                          placeholder="Tell us about your craft, your inspiration, and your vision..."
                          rows={3}
                          className="w-full text-xl sm:text-2xl font-serif bg-transparent border-none p-0 outline-none focus:ring-0 placeholder:text-white/5 text-white resize-none"
                          value={sellForm.description}
                          onChange={(e) => setSellForm({...sellForm, description: e.target.value})}
                        />
                        <div className="h-[1px] w-full bg-white/10 mt-4 group-focus-within:bg-white/30 transition-colors" />
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--color-charcoal)] flex flex-col text-white"
          >
            <div className="container mx-auto px-6 py-8">
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-serif font-bold text-white">
                  femart<span className="text-[var(--color-rose)]">.</span>
                </span>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-8 h-8 text-white" />
                </button>
              </div>

              <div className="max-w-3xl mx-auto">
                <div className="flex gap-4 mb-8">
                  <button 
                    onClick={() => setSearchType("products")}
                    className={`flex-1 py-4 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${
                      searchType === "products" 
                        ? "border-[var(--color-rose)] bg-[var(--color-rose)]/10 text-[var(--color-rose-light)]" 
                        : "border-white/10 text-white/40 hover:border-white/20"
                    }`}
                  >
                    <ShoppingBag className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-widest text-[10px]">Search Products</span>
                  </button>
                  <button 
                    onClick={() => setSearchType("shops")}
                    className={`flex-1 py-4 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${
                      searchType === "shops" 
                        ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold-light)]" 
                        : "border-white/10 text-white/40 hover:border-white/20"
                    }`}
                  >
                    <Store className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-widest text-[10px]">Search Shops</span>
                  </button>
                </div>

                <div className="relative">
                  <input 
                    autoFocus
                    type="text"
                    placeholder={`Type to find ${searchType}...`}
                    className="w-full text-4xl sm:text-6xl font-serif border-none outline-none focus:outline-none focus:ring-0 placeholder:text-white/10 text-white bg-transparent p-0"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="h-[2px] w-full bg-white/5 mt-6 overflow-hidden">
                    <motion.div 
                      className={`h-full ${searchType === "products" ? "bg-[var(--color-rose)]" : "bg-[var(--color-gold)]"}`}
                      initial={{ width: 0 }}
                      animate={{ width: searchQuery.length > 0 ? "100%" : "0%" }}
                    />
                  </div>
                </div>

                {searchQuery.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-16"
                  >
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Suggested Discovery</h3>
                    <div className="grid gap-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 cursor-pointer group transition-all">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-white/10 rounded-xl" />
                            <div>
                              <p className="font-bold text-lg text-white">Sample {searchType === "products" ? "Product" : "Shop"} {i}</p>
                              <p className="text-sm text-white/40 italic">Handcrafted elegance for your soul</p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  ChevronDown,
  MapPin,
  Package,
  Menu,
  X,
  Phone,
  Mail,
  Home,
  Tags
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);

  const navLinks = [
    "Fashion", "Electronics", "Home & Living", "Beauty", "Sports",
    "Grocery", "Mother & Baby", "Flash Sale", "Vouchers"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "bg-white"
        }`}
      >
        {/* Top bar (hidden on mobile, small details) */}
        <div className={`hidden md:block w-full transition-all duration-300 ${scrolled ? 'h-0 overflow-hidden opacity-0' : 'bg-gray-50 border-b border-gray-100 py-1.5'}`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between text-[11px] text-gray-500 font-medium">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 hover:text-purple-600 cursor-pointer transition-colors">
                <Phone size={12} /> 16447 (Customer Care)
              </span>
              <span className="flex items-center gap-1 hover:text-purple-600 cursor-pointer transition-colors">
                <MapPin size={12} /> Deliver to Bangladesh
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="cursor-pointer hover:text-purple-600 transition-colors">Sell on Femart</span>
              <span className="cursor-pointer hover:text-purple-600 transition-colors">Download App</span>
              <span className="cursor-pointer hover:text-purple-600 transition-colors flex items-center gap-1">
                EN <ChevronDown size={12} />
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between py-3 md:py-4 gap-4">
            
            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 -ml-2 text-gray-700 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 group">
              <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
                <span className="text-white font-black text-xl leading-none">F</span>
              </div>
              <span className="text-gray-900 font-black text-2xl tracking-tight hidden sm:block group-hover:text-purple-700 transition-colors">
                femart
              </span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-3xl mx-8">
              <div className="flex w-full relative group items-center">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-28 py-3 bg-gray-50/80 border-2 border-gray-100 rounded-full text-sm outline-none transition-all focus:bg-white focus:border-purple-400 focus:shadow-[0_0_0_4px_rgba(139,92,246,0.15)] hover:border-gray-200 hover:bg-gray-50 text-gray-800 placeholder:text-gray-400"
                />
                <button className="absolute right-1.5 top-1.5 bottom-1.5 px-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm rounded-full flex items-center justify-center transition-colors shadow-sm">
                  Search
                </button>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button className="hidden sm:flex relative p-2.5 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all">
                <User size={22} />
              </button>
              <button className="hidden sm:flex relative p-2.5 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-all">
                <Heart size={22} />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  3
                </span>
              </button>
              <button className="relative p-2.5 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all">
                <ShoppingCart size={22} />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-purple-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  5
                </span>
              </button>
            </div>
          </div>

          {/* Search Bar - Mobile */}
          <div className="lg:hidden pb-3">
            <div className="flex w-full relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
                <Search size={16} />
              </div>
              <input
                type="text"
                placeholder="Search in Femart..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border-2 border-gray-100 focus:border-purple-400 rounded-full text-sm outline-none focus:bg-white transition-all focus:shadow-[0_0_0_4px_rgba(139,92,246,0.15)] text-gray-800 placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className={`hidden lg:block border-t border-gray-100 transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'opacity-100'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-1 py-1 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full whitespace-nowrap transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-sm bg-white z-[70] shadow-2xl flex flex-col overflow-hidden lg:hidden"
            >
              <div className="p-5 bg-gradient-to-br from-purple-600 to-indigo-700 text-white flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight">Welcome to Femart</h3>
                    <p className="text-xs text-white/70">Login / Register</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <nav className="p-4 space-y-1">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-50 text-gray-700 font-medium transition-colors">
                    <Home size={20} className="text-gray-400" />
                    Home
                  </Link>
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-50 text-gray-700 font-medium transition-colors">
                    <Tags size={20} className="text-gray-400" />
                    Hot Deals
                  </Link>
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-50 text-gray-700 font-medium transition-colors">
                    <Package size={20} className="text-gray-400" />
                    My Orders
                  </Link>
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-50 text-gray-700 font-medium transition-colors">
                    <Heart size={20} className="text-gray-400" />
                    Wishlist
                  </Link>

                  <div className="my-4 border-t border-gray-100" />

                  <button
                    onClick={() => setShowMobileCategories(!showMobileCategories)}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-gray-700 font-medium transition-colors"
                  >
                    <span className="flex items-center gap-4">
                      <Menu size={20} className="text-gray-400" />
                      All Categories
                    </span>
                    <ChevronDown size={18} className={`text-gray-400 transition-transform ${showMobileCategories ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {showMobileCategories && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-12 pr-4 py-2 space-y-2">
                          {navLinks.map((link) => (
                            <Link
                              key={link}
                              href="#"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-2 text-sm text-gray-600 hover:text-purple-600 transition-colors"
                            >
                              {link}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </nav>

                <div className="p-6 bg-gray-50 mt-auto border-t border-gray-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Contact & Support</h4>
                  <div className="space-y-3">
                    <a href="tel:16447" className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">
                      <Phone size={16} className="text-gray-400" /> 16447
                    </a>
                    <a href="mailto:support@femart.com" className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">
                      <Mail size={16} className="text-gray-400" /> support@femart.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

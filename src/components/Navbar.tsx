"use client";

import { useState } from "react";
import {
  Search, ShoppingCart, Heart, User, ChevronDown,
  MapPin, Package, Menu, X, Phone
} from "lucide-react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    "Fashion", "Electronics", "Home & Living", "Beauty", "Sports",
    "Grocery", "Mother & Baby", "Flash Sale", "Vouchers"
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="navbar-top py-2 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Desktop: Top row */}
          <div className="hidden md:flex items-center gap-4 text-xs text-white/80 mb-2 justify-between">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Phone size={11} /> 16447 (Customer Care)
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={11} /> Deliver to Bangladesh
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="cursor-pointer hover:text-white transition-colors">Sell on Femart</span>
              <span className="cursor-pointer hover:text-white transition-colors">Download App</span>
              <span className="cursor-pointer hover:text-white transition-colors flex items-center gap-1">
                EN <ChevronDown size={12} />
              </span>
            </div>
          </div>

          {/* Main navbar */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <a href="/" className="flex items-center gap-1 shrink-0">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-purple-600 font-black text-lg leading-none">F</span>
              </div>
              <span className="text-white font-black text-xl tracking-tight hidden sm:block">femart</span>
            </a>

            {/* Search bar */}
            <div className="search-bar flex-1 max-w-2xl shadow-md">
              <input
                type="text"
                placeholder="Search in Femart..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2.5 text-sm outline-none"
                id="search-input"
              />
              <button className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white transition-colors">
                <Search size={18} />
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-3 shrink-0">
              <button className="hidden md:flex flex-col items-center text-white cursor-pointer hover:opacity-80 transition-opacity group">
                <User size={20} />
                <span className="text-[10px] mt-0.5 hidden lg:block">Account</span>
              </button>
              <button className="hidden md:flex flex-col items-center text-white cursor-pointer hover:opacity-80 transition-opacity relative">
                <Heart size={20} />
                <span className="text-[10px] mt-0.5 hidden lg:block">Wishlist</span>
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">3</span>
              </button>
              <button className="flex flex-col items-center text-white cursor-pointer hover:opacity-80 transition-opacity relative">
                <ShoppingCart size={20} />
                <span className="text-[10px] mt-0.5 hidden lg:block">Cart</span>
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">5</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category nav bar */}
      <div className="bg-white border-b border-gray-200 shadow-sm overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 py-2">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="category-nav-link text-xs whitespace-nowrap block"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b shadow-lg animate-slide-in">
          <div className="px-4 py-3 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a key={link} href="#" className="py-2 px-3 text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                {link}
              </a>
            ))}
            <hr className="my-2" />
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <User size={16} /><span>My Account</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Package size={16} /><span>My Orders</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

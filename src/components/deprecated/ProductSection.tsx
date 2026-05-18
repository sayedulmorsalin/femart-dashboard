"use client";

import { useState } from "react";
import { Grid, List, SlidersHorizontal } from "lucide-react";
import { featuredProducts } from "@/data/products";
import ProductCard from "./ProductCard";

const filters = ["All", "Fashion", "Electronics", "Home & Living", "Beauty", "Sports"];

export default function ProductSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  const filtered = activeFilter === "All"
    ? featuredProducts
    : featuredProducts.filter((p) => p.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 mb-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Section Header */}
        <div className="section-header">
          <div>
            <h2 className="section-title">Just For You</h2>
            <p className="text-xs text-gray-400 mt-0.5">Personalised picks based on your interests</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Layout toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setLayout("grid")}
                className={`p-1.5 rounded-md transition-all ${layout === "grid" ? "bg-white shadow-sm text-purple-600" : "text-gray-400 hover:text-gray-600"}`}
                title="Grid view"
              >
                <Grid size={15} />
              </button>
              <button
                onClick={() => setLayout("list")}
                className={`p-1.5 rounded-md transition-all ${layout === "list" ? "bg-white shadow-sm text-purple-600" : "text-gray-400 hover:text-gray-600"}`}
                title="List view"
              >
                <List size={15} />
              </button>
            </div>
            <a href="#" className="see-all-btn flex items-center gap-1">
              View All <span className="text-lg leading-none">→</span>
            </a>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 overflow-x-auto scrollbar-hide">
          <SlidersHorizontal size={14} className="text-gray-400 shrink-0" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                activeFilter === f
                  ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                  : "bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="p-4">
          {layout === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-4 gap-3">
              {filtered.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
                >
                  <ProductCard product={product} layout="grid" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
                >
                  <ProductCard product={product} layout="list" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Load More */}
        <div className="px-5 pb-5 flex justify-center">
          <button className="px-8 py-2.5 border-2 border-purple-600 text-purple-600 font-semibold text-sm rounded-full hover:bg-purple-600 hover:text-white transition-all duration-200 hover:shadow-lg hover:shadow-purple-200">
            Load More Products
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { categories } from "@/data/products";

export default function CategoryIcons() {
  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 mb-5">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-gray-800 text-lg tracking-tight">Shop by Category</h2>
          <a href="#" className="text-purple-600 text-xs font-bold bg-purple-50 hover:bg-purple-100 px-3.5 py-1.5 rounded-full transition-colors">See All Categories</a>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {categories.map((cat) => (
            <div key={cat.id} className="category-icon-card" id={`category-${cat.id}`}>
              <div
                className="icon-wrapper bg-gradient-to-br from-white to-purple-50/50"
                style={{ background: cat.bgColor }}
              >
                <span role="img" aria-label={cat.name} className="text-2xl">{cat.icon}</span>
              </div>
              <span className="category-name text-xs font-bold text-gray-700 text-center leading-normal mt-1.5">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

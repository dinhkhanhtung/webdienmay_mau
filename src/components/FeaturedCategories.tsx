"use client";

import React from "react";
import { storeConfig } from "@/config/storeConfig";
import { CategoryIcon } from "./HeroSection";

export const FeaturedCategories: React.FC = () => {
  const handleCategoryClick = (categoryId: string) => {
    // Dispatch a custom event to change the tab of ProductTabs component
    const event = new CustomEvent("changeCategoryTab", { detail: categoryId });
    window.dispatchEvent(event);
    
    // Scroll smoothly to products grid
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white border-y border-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-1.5">
          <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">Khám phá</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-wide">Danh mục nổi bật</h2>
          <div className="w-12 h-1 bg-secondary rounded-full mt-1"></div>
        </div>

        {/* Circular Icons Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 sm:gap-8 mt-4">
          {storeConfig.navigation.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="flex flex-col items-center gap-3 group transition-transform hover:-translate-y-1 duration-300"
            >
              {/* Icon container */}
              <div 
                className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md"
                style={{ borderRadius: "50%" }}
              >
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <CategoryIcon name={cat.icon} />
                </div>
              </div>
              
              {/* Category Label */}
              <span className="text-xs font-extrabold text-slate-700 group-hover:text-primary transition-colors text-center">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

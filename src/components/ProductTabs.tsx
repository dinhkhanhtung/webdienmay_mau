"use client";

import React, { useState, useEffect } from "react";
import { storeConfig, Product } from "@/config/storeConfig";
import { ProductCard } from "./ProductCard";
import { Sparkles, Grid } from "lucide-react";

export const ProductTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // Get categories from storeConfig and prepend an "All" tab
  const tabs = [
    { id: "all", label: "Tất cả sản phẩm" },
    ...storeConfig.navigation.categories
  ];

  // Listen to custom event for dynamic tab change from external components
  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const categoryId = (e as CustomEvent).detail;
      // Ensure the category id exists in our tabs
      if (tabs.some(tab => tab.id === categoryId)) {
        setActiveTab(categoryId);
      }
    };

    window.addEventListener("changeCategoryTab", handleTabChange);
    return () => window.removeEventListener("changeCategoryTab", handleTabChange);
  }, [tabs]);

  // Filter products based on selected tab
  useEffect(() => {
    // We only display regular products in this section, or all products
    // To make it diverse, we display all products matching the category.
    // If 'all', display all products that are NOT flash sales, to keep flash sale exclusive, or display all.
    // Let's filter out flash sale items or display them as well. Filter out makes regular grid look cleaner.
    const baseProducts = storeConfig.products; // display all products

    if (activeTab === "all") {
      setFilteredProducts(baseProducts);
    } else {
      const filtered = baseProducts.filter(p => p.category === activeTab);
      setFilteredProducts(filtered);
    }
  }, [activeTab]);

  return (
    <section id="products" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-6">
      <div className="flex flex-col gap-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex flex-col gap-1.5 text-left">
            <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest flex items-center gap-1">
              <Sparkles size={12} className="text-secondary" />
              Sản phẩm bán chạy
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-wide">
              Siêu thị mua sắm
            </h2>
          </div>

          {/* Navigation/Filter Tabs (Scrollable on Mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-bold whitespace-nowrap transition-all duration-300 transform active:scale-95 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-md"
                    : "bg-white text-slate-600 hover:text-primary border border-slate-100 hover:bg-slate-50"
                }`}
                style={{ borderRadius: "var(--radius-theme)" }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="w-full bg-white border border-slate-100 p-12 text-center flex flex-col items-center justify-center" style={{ borderRadius: "var(--radius-theme)" }}>
            <div className="w-12 h-12 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-3">
              <Grid size={24} />
            </div>
            <h3 className="text-sm font-bold text-slate-800">Không có sản phẩm nào</h3>
            <p className="text-xs text-slate-400 mt-1">Sản phẩm thuộc danh mục này đang được cập nhật, quý khách vui lòng quay lại sau.</p>
          </div>
        )}
      </div>
    </section>
  );
};

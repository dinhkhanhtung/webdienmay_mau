"use client";

import React, { useState, useRef, useEffect } from "react";
import { storeConfig, Product } from "@/config/storeConfig";
import { useCart } from "@/context/CartContext";
import { 
  Search, 
  ShoppingCart, 
  PhoneCall, 
  MapPin, 
  Mail, 
  Menu, 
  X, 
  TrendingUp,
  Sparkles
} from "lucide-react";

export const Header: React.FC = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);

  const popularKeywords = [
    "Tivi LG 4K",
    "Tủ lạnh Inverter",
    "iPhone 15",
    "Máy giặt LG",
    "Điều hòa Daikin",
    "MacBook M3"
  ];

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle search logic
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = storeConfig.products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.specs.some((spec) => spec.toLowerCase().includes(query))
    );
    setSearchResults(filtered.slice(0, 5)); // Limit to 5 results
  }, [searchQuery]);

  const handleKeywordClick = (keyword: string) => {
    setSearchQuery(keyword);
    setShowSuggestions(true);
  };

  const handleProductClick = (productId: string) => {
    setShowSuggestions(false);
    setSearchQuery("");
    
    // Scroll to the product element smoothly
    const element = document.getElementById(productId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      // Add a brief highlight flash
      element.classList.add("ring-4", "ring-primary", "ring-offset-2");
      setTimeout(() => {
        element.classList.remove("ring-4", "ring-primary", "ring-offset-2");
      }, 2000);
    }
  };

  const formatVND = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  return (
    <header className="w-full z-40 relative bg-white shadow-sm">
      {/* 1. Top Bar */}
      <div className="w-full bg-slate-900 text-white text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
            <a href={`tel:${storeConfig.info.hotline}`} className="flex items-center gap-1 hover:text-secondary transition-colors">
              <PhoneCall size={12} className="text-secondary" />
              <span>Hotline 24/7: <strong>{storeConfig.info.hotlineFormatted}</strong></span>
            </a>
            <span className="hidden md:inline text-slate-600">|</span>
            <a href="#store-map" className="hidden md:flex items-center gap-1 hover:text-secondary transition-colors">
              <MapPin size={12} className="text-secondary" />
              <span className="truncate max-w-xs">{storeConfig.info.address}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${storeConfig.info.email}`} className="flex items-center gap-1 hover:text-secondary transition-colors">
              <Mail size={12} />
              <span>{storeConfig.info.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Nav */}
      <div className="w-full bg-white py-4 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0">
            <span className="w-10 h-10 bg-primary text-white flex items-center justify-center font-black text-xl shadow-md rounded-[var(--radius-theme)]" style={{ borderRadius: "var(--radius-theme)" }}>
              {storeConfig.info.logoText.charAt(0)}
            </span>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl leading-none text-primary uppercase tracking-tight">
                {storeConfig.info.logoText}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold leading-none mt-1">
                Siêu Thị Điện Máy
              </span>
            </div>
          </a>

          {/* Smart Search Bar */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm sản phẩm, thương hiệu, tính năng (ví dụ: Tivi 4K, Inverter)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-4 pr-10 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 focus:border-primary text-sm shadow-inner transition-all duration-200"
                style={{ borderRadius: "var(--radius-theme)" }}
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                <Search size={18} />
              </button>
            </div>

            {/* Dropdown Suggestions & Results */}
            {showSuggestions && (
              <div 
                className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 shadow-2xl z-50 overflow-hidden divide-y divide-slate-100"
                style={{ borderRadius: "var(--radius-theme)" }}
              >
                {/* 1. Fake Search Suggestions when query is empty */}
                {searchQuery.trim() === "" && (
                  <div className="p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      <TrendingUp size={14} className="text-primary" />
                      <span>Tìm kiếm phổ biến</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {popularKeywords.map((keyword, index) => (
                        <button
                          key={index}
                          onClick={() => handleKeywordClick(keyword)}
                          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-full border border-slate-100 hover:border-slate-200 transition-colors"
                        >
                          {keyword}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Real-time Search Results when query is typed */}
                {searchQuery.trim() !== "" && (
                  <div>
                    {searchResults.length > 0 ? (
                      <div className="p-2">
                        <div className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                          <Sparkles size={12} className="text-secondary" />
                          <span>Sản phẩm gợi ý ({searchResults.length})</span>
                        </div>
                        {searchResults.map((product) => (
                          <button
                            key={product.id}
                            onClick={() => handleProductClick(product.id)}
                            className="w-full flex items-center gap-3 p-2 hover:bg-slate-50 transition-colors text-left"
                            style={{ borderRadius: "calc(var(--radius-theme) - 4px)" }}
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-10 h-10 object-cover bg-slate-100 border border-slate-100"
                              style={{ borderRadius: "8px" }}
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-semibold text-slate-800 truncate leading-snug">
                                {product.name}
                              </h4>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-xs font-bold text-primary">
                                  {formatVND(product.price)}
                                </span>
                                {product.discountPercentage > 0 && (
                                  <span className="text-[10px] text-slate-400 line-through">
                                    {formatVND(product.originalPrice)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center text-slate-500 text-sm">
                        Không tìm thấy sản phẩm phù hợp với <strong>"{searchQuery}"</strong>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Hotline & Cart Action */}
          <div className="flex items-center gap-4">
            {/* Phone (Desktop only) */}
            <a 
              href={`tel:${storeConfig.info.hotline}`}
              className="hidden lg:flex items-center gap-2.5 p-1.5 px-3 border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-colors"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <div className="w-9 h-9 bg-primary/10 text-primary rounded-full flex items-center justify-center pulse-animation">
                <PhoneCall size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-bold uppercase leading-none">Tư vấn bán hàng</span>
                <span className="text-sm font-extrabold text-primary mt-0.5">{storeConfig.info.hotlineFormatted}</span>
              </div>
            </a>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-primary text-white hover:opacity-95 shadow-md flex items-center justify-center gap-2 group transition-all duration-300"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-wide pr-1">Giỏ hàng</span>
              {totalItems > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 bg-secondary text-slate-900 text-[10px] font-black w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white animate-bounce shadow-md">
                  {totalItems}
                </span>
              ) : (
                <span className="absolute -top-1.5 -right-1.5 bg-slate-400 text-white text-[10px] font-black w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  0
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar (Only visible on mobile screens) */}
      <div className="md:hidden px-4 py-3 bg-slate-50 border-b border-slate-100 relative">
        <div ref={searchRef} className="relative">
          <input
            type="text"
            placeholder="Tìm sản phẩm, ngành hàng..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            className="w-full pl-4 pr-10 py-2 bg-white border border-slate-200 focus:border-primary text-sm shadow-sm transition-all duration-200"
            style={{ borderRadius: "var(--radius-theme)" }}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={16} />
          </button>

          {/* Mobile Dropdown Suggestions & Results */}
          {showSuggestions && (
            <div 
              className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 shadow-2xl z-50 overflow-hidden divide-y divide-slate-100"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              {/* Fake Suggestions */}
              {searchQuery.trim() === "" && (
                <div className="p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <TrendingUp size={12} className="text-primary" />
                    <span>Tìm kiếm phổ biến</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {popularKeywords.map((keyword, index) => (
                      <button
                        key={index}
                        onClick={() => handleKeywordClick(keyword)}
                        className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-medium rounded-full border border-slate-100 transition-colors"
                      >
                        {keyword}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Real-time search results */}
              {searchQuery.trim() !== "" && (
                <div>
                  {searchResults.length > 0 ? (
                    <div className="p-1">
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => handleProductClick(product.id)}
                          className="w-full flex items-center gap-2 p-2 hover:bg-slate-50 transition-colors text-left"
                          style={{ borderRadius: "calc(var(--radius-theme) - 4px)" }}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-8 h-8 object-cover bg-slate-100"
                            style={{ borderRadius: "6px" }}
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[11px] font-semibold text-slate-800 truncate">
                              {product.name}
                            </h4>
                            <span className="text-[11px] font-bold text-primary">
                              {formatVND(product.price)}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-slate-500 text-xs">
                      Không tìm thấy sản phẩm phù hợp.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3. Navigation bar (Desktop only) */}
      <nav className="hidden md:block w-full bg-slate-50 border-b border-slate-100 py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <ul className="flex items-center gap-6">
            {storeConfig.navigation.headerMenu.map((item, index) => (
              <li key={index}>
                <a 
                  href={item.href} 
                  className="text-xs font-bold text-slate-600 hover:text-primary uppercase tracking-wider transition-colors py-2 block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Quick Support Message */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
            <span>Cửa hàng mở cửa từ 8:00 - 22:00 hàng ngày (Cả Chủ Nhật)</span>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
          <div className="w-4/5 max-w-sm h-full bg-white p-6 shadow-2xl flex flex-col gap-6 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-primary text-lg uppercase">{storeConfig.info.name}</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            
            <ul className="flex flex-col gap-4 divide-y divide-slate-100">
              {storeConfig.navigation.headerMenu.map((item, index) => (
                <li key={index} className="pt-3 first:pt-0">
                  <a 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm font-bold text-slate-700 hover:text-primary uppercase tracking-wide block py-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-slate-100 pt-6 flex flex-col gap-4">
              <a href={`tel:${storeConfig.info.hotline}`} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <PhoneCall size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-bold uppercase leading-none">Gọi hotline tư vấn</span>
                  <span className="text-xs font-black text-slate-800 mt-1">{storeConfig.info.hotlineFormatted}</span>
                </div>
              </a>
              
              <div className="text-[11px] text-slate-400 text-center leading-relaxed">
                Địa chỉ: {storeConfig.info.address}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

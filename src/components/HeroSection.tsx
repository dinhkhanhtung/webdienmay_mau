"use client";

import React, { useState, useEffect } from "react";
import { storeConfig } from "@/config/storeConfig";
import * as Icons from "lucide-react";
import { ChevronLeft, ChevronRight, Gift, ShieldCheck, Truck } from "lucide-react";

// Safe icon renderer component
export const CategoryIcon: React.FC<{ name: string; className?: string }> = ({ name, className = "" }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) {
    // Smart fallbacks
    if (name === "Refrigerator") return <Icons.Archive className={className} size={18} />;
    if (name === "AirConditioner" || name === "Airplay") return <Icons.Wind className={className} size={18} />;
    if (name === "WashingMachine") return <Icons.Cpu className={className} size={18} />;
    return <Icons.Grid className={className} size={18} />;
  }
  return <IconComponent className={className} size={18} />;
};

export const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const mainBanners = [
    {
      id: 1,
      title: "SIÊU SALE HÈ RỰC RỠ",
      subtitle: "Giảm trực tiếp đến 3,000,000đ khi đặt mua Tivi 4K dòng mới nhất",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&q=80",
      cta: "Mua Ngay",
      link: "#flash-sale"
    },
    {
      id: 2,
      title: "GIẢI NHIỆT MÙA NÓNG",
      subtitle: "Bao phí lắp đặt + Tặng ống đồng + Trả góp 0% cho tất cả dòng Máy Lạnh",
      image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1000&q=80",
      cta: "Xem Khuyến Mãi",
      link: "#products"
    },
    {
      id: 3,
      title: "LÊN ĐỜI SIÊU PHẨM SMARTPHONE",
      subtitle: "Thu cũ đổi mới hỗ trợ đến 2,000,000đ. Bảo hành chính hãng 18 tháng.",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000&q=80",
      cta: "Đặt Hàng Ngay",
      link: "#products"
    }
  ];

  // Auto transition slides
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mainBanners.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [mainBanners.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mainBanners.length) % mainBanners.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mainBanners.length);
  };

  const handleCategoryClick = (categoryId: string) => {
    // Scroll directly to product tabs and set category filter (handled via window custom event)
    const event = new CustomEvent("changeCategoryTab", { detail: categoryId });
    window.dispatchEvent(event);
    
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Main Grid: Categories + Slider + Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* 1. Left Vertical Category Menu */}
        <div 
          className="hidden lg:flex flex-col bg-white border border-slate-100 shadow-sm p-4 overflow-hidden"
          style={{ borderRadius: "var(--radius-theme)" }}
        >
          <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
            <Icons.Menu size={18} className="text-primary font-bold" />
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">Danh mục sản phẩm</h3>
          </div>
          <ul className="flex flex-col gap-1">
            {storeConfig.navigation.categories.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => handleCategoryClick(cat.id)}
                  className="w-full flex items-center justify-between p-2.5 text-xs font-semibold text-slate-700 hover:text-white hover:bg-primary transition-all duration-200 text-left group"
                  style={{ borderRadius: "calc(var(--radius-theme) - 6px)" }}
                >
                  <div className="flex items-center gap-3">
                    <CategoryIcon name={cat.icon} className="text-primary group-hover:text-white group-hover:scale-110 transition-all" />
                    <span>{cat.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-white transition-colors" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Middle Promo Slider */}
        <div className="col-span-1 lg:col-span-2 relative group overflow-hidden shadow-sm" style={{ borderRadius: "var(--radius-theme)" }}>
          <div className="w-full h-[320px] sm:h-[380px] relative">
            {mainBanners.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                  index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent z-10" />
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-20 flex flex-col items-start gap-2 text-white">
                  <span className="px-2.5 py-1 bg-secondary text-slate-900 text-[10px] font-black uppercase tracking-wider rounded-md">
                    Khuyến mãi Hot
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black uppercase leading-tight tracking-wide mt-2">
                    {slide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-md line-clamp-2 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <a
                    href={slide.link}
                    className="mt-3 px-5 py-2.5 bg-white text-primary hover:bg-secondary hover:text-slate-900 text-xs font-bold shadow-md transition-all duration-300 transform active:scale-95"
                    style={{ borderRadius: "var(--radius-theme)" }}
                  >
                    {slide.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight size={18} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 right-6 z-20 flex gap-2">
            {mainBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-secondary w-6" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3. Right Secondary Promo Banners */}
        <div className="col-span-1 flex flex-col gap-4 sm:flex-row lg:flex-col justify-between">
          
          {/* Banner 1 */}
          <div 
            className="flex-1 min-h-[150px] relative overflow-hidden group shadow-sm flex flex-col justify-end p-5 text-white"
            style={{ borderRadius: "var(--radius-theme)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-slate-950/20 z-10 transition-all group-hover:from-slate-950/90" />
            <img
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=500&q=80"
              alt="Gia Dụng Thông Minh"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="relative z-20 flex flex-col items-start gap-1">
              <span className="text-[9px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">SALE 50%</span>
              <h4 className="text-sm font-black uppercase tracking-wide mt-1">Gia Dụng Thông Minh</h4>
              <p className="text-[10px] text-slate-200">Sắm sửa gian bếp - Trọn vẹn yêu thương</p>
              <a href="#products" className="text-[10px] font-black text-secondary hover:underline uppercase tracking-wide mt-2">Xem ngay →</a>
            </div>
          </div>

          {/* Banner 2 */}
          <div 
            className="flex-1 min-h-[150px] relative overflow-hidden group shadow-sm flex flex-col justify-end p-5 text-white"
            style={{ borderRadius: "var(--radius-theme)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-slate-950/20 z-10 transition-all group-hover:from-slate-950/90" />
            <img
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80"
              alt="Máy Giặt Tiêu Chuẩn"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="relative z-20 flex flex-col items-start gap-1">
              <span className="text-[9px] bg-secondary text-slate-900 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">TRẢ GÓP 0%</span>
              <h4 className="text-sm font-black uppercase tracking-wide mt-1">Máy Giặt Inverter</h4>
              <p className="text-[10px] text-slate-200">Giặt sạch, bảo vệ quần áo tối đa</p>
              <a href="#products" className="text-[10px] font-black text-secondary hover:underline uppercase tracking-wide mt-2">Xem ngay →</a>
            </div>
          </div>
          
        </div>
      </div>

      {/* 4. Sub-hero Trust Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 border border-slate-100 bg-white" style={{ borderRadius: "var(--radius-theme)" }}>
        <div className="flex items-center gap-3 justify-center py-2">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
            <Truck size={18} />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800">Miễn phí giao hàng</span>
            <span className="text-[10px] text-slate-500">Trong vòng 10km quanh cửa hàng</span>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-center py-2 sm:border-x border-slate-100">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
            <ShieldCheck size={18} />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800">100% Chính Hãng</span>
            <span className="text-[10px] text-slate-500">Bảo hành chính thức từ hãng lớn</span>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-center py-2">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
            <Gift size={18} />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800">Quà tặng ngập tràn</span>
            <span className="text-[10px] text-slate-500">Nhiều phần quà hấp dẫn đi kèm</span>
          </div>
        </div>
      </div>
    </section>
  );
};

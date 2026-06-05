"use client";

import React, { useState, useEffect } from "react";
import { storeConfig, Product } from "@/config/storeConfig";
import { ProductCard } from "./ProductCard";
import { Flame, Clock } from "lucide-react";

export const FlashSale: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00"
  });

  // Filter flash sale products
  const flashSaleProducts = storeConfig.products.filter(p => p.isFlashSale);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = +endOfDay - +now;
      
      let hours = "00";
      let minutes = "00";
      let seconds = "00";

      if (difference > 0) {
        const h = Math.floor(difference / (1000 * 60 * 60));
        const m = Math.floor((difference / 1000 / 60) % 60);
        const s = Math.floor((difference / 1000) % 60);

        hours = h < 10 ? `0${h}` : `${h}`;
        minutes = m < 10 ? `0${m}` : `${m}`;
        seconds = s < 10 ? `0${s}` : `${s}`;
      }

      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft(); // run once immediately
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  if (flashSaleProducts.length === 0) return null;

  return (
    <section id="flash-sale" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Container with bright red/orange theme border */}
      <div 
        className="w-full bg-slate-900 border border-slate-800 p-5 sm:p-7 shadow-2xl relative overflow-hidden"
        style={{ borderRadius: "var(--radius-theme)" }}
      >
        {/* Ambient background glow */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

        {/* 1. Header with Title & Countdown */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600/20 text-red-500 rounded-full flex items-center justify-center pulse-animation">
              <Flame size={22} fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider leading-none">
                Giờ vàng giá sốc
              </h2>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">Số lượng có hạn, mua ngay kẻo lỡ!</span>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wide">
              <Clock size={14} className="text-slate-400" />
              Kết thúc sau:
            </span>
            <div className="flex items-center gap-1">
              <div className="bg-red-600 text-white font-black text-sm px-2.5 py-1.5 rounded-lg shadow-inner min-w-9 text-center">
                {timeLeft.hours}
              </div>
              <span className="text-red-500 font-bold text-lg">:</span>
              <div className="bg-red-600 text-white font-black text-sm px-2.5 py-1.5 rounded-lg shadow-inner min-w-9 text-center">
                {timeLeft.minutes}
              </div>
              <span className="text-red-500 font-bold text-lg">:</span>
              <div className="bg-red-600 text-white font-black text-sm px-2.5 py-1.5 rounded-lg shadow-inner min-w-9 text-center">
                {timeLeft.seconds}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Products Grid with Inventory Progress Bars */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {flashSaleProducts.map((product) => {
            const total = product.itemsTotal || 10;
            const left = product.itemsLeft || 5;
            const percentage = (left / total) * 100;

            return (
              <div key={product.id} className="flex flex-col gap-3">
                {/* Standard Card */}
                <ProductCard product={product} />

                {/* Progress bar container */}
                <div className="w-full bg-slate-800 p-3 flex flex-col gap-2 border border-slate-700/50" style={{ borderRadius: "var(--radius-theme)" }}>
                  <div className="flex justify-between items-center text-[10px] sm:text-xs font-extrabold">
                    <span className="text-slate-400">Trạng thái:</span>
                    <span className={`${left <= 3 ? "text-orange-500" : "text-white"}`}>
                      {left <= 3 ? `🔥 Chỉ còn ${left}/${total} chiếc` : `Còn lại ${left}/${total} sản phẩm`}
                    </span>
                  </div>
                  {/* Progress Line */}
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        left <= 3 ? "bg-gradient-to-r from-orange-500 to-red-600" : "bg-gradient-to-r from-yellow-500 to-orange-500"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

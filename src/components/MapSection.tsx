"use client";

import React from "react";
import { storeConfig } from "@/config/storeConfig";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";

export const MapSection: React.FC = () => {
  // Extract map embed url, fallback to a standard hanoi map if empty
  const mapUrl = storeConfig.info.mapsEmbedUrl || "https://www.google.com/maps/embed";

  // Google Maps search query link based on address
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    storeConfig.info.address
  )}`;

  return (
    <section id="store-map" className="w-full relative py-8 px-4 sm:px-6 lg:px-8 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">Hệ thống</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-wide">
            Cửa hàng & Bản đồ
          </h2>
          <div className="w-12 h-1 bg-secondary rounded-full mt-1"></div>
        </div>

        {/* Map Container & Info card */}
        <div 
          className="w-full h-[450px] relative overflow-hidden bg-slate-200 shadow-lg flex flex-col lg:flex-row"
          style={{ borderRadius: "var(--radius-theme)" }}
        >
          {/* 1. Google Map Iframe (Full width on desktop behind info card, or side-by-side) */}
          <div className="w-full h-full lg:absolute lg:inset-0 z-0">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cửa hàng Google Maps"
              className="grayscale-[20%] contrast-[110%] hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* 2. Floating Info Card (Overlaid on desktop, stacked below on mobile) */}
          <div 
            className="w-full lg:w-[360px] bg-white/95 backdrop-blur-md p-6 lg:absolute lg:top-8 lg:left-8 z-10 flex flex-col gap-5 border border-slate-100"
            style={{ borderRadius: "var(--radius-theme)" }}
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold text-primary uppercase tracking-wider">Trụ sở chính</span>
              <h3 className="text-base font-black text-slate-800 mt-1 uppercase">{storeConfig.info.name}</h3>
            </div>

            <div className="flex flex-col gap-4 text-xs font-semibold text-slate-600">
              {/* Address */}
              <div className="flex gap-3">
                <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{storeConfig.info.address}</span>
              </div>

              {/* Hotline */}
              <div className="flex gap-3 items-center">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href={`tel:${storeConfig.info.hotline}`} className="hover:text-primary transition-colors text-sm font-bold text-slate-800">
                  {storeConfig.info.hotlineFormatted}
                </a>
              </div>

              {/* Email */}
              <div className="flex gap-3 items-center">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <a href={`mailto:${storeConfig.info.email}`} className="hover:text-primary transition-colors">
                  {storeConfig.info.email}
                </a>
              </div>

              {/* Working Hours */}
              <div className="flex gap-3">
                <Clock size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span>Mở cửa hàng ngày:</span>
                  <strong className="text-slate-800">08:00 - 22:00</strong>
                </div>
              </div>
            </div>

            {/* Navigation Button */}
            <a
              href={googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-primary text-white text-xs font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 shadow-md"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <Navigation size={14} className="fill-white" />
              <span>CLICK CHỈ ĐƯỜNG TRÊN GOOGLE MAPS</span>
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};

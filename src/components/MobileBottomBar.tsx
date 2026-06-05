"use client";

import React from "react";
import { storeConfig } from "@/config/storeConfig";
import { Phone, MessageCircle, Send, MapPin } from "lucide-react";

export const MobileBottomBar: React.FC = () => {
  const hotlineLink = `tel:${storeConfig.info.hotline}`;
  const zaloLink = `https://zalo.me/${storeConfig.info.zaloNumber}`;
  const messengerLink = `https://m.me/${storeConfig.info.messengerId}`;
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    storeConfig.info.address
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-t border-slate-200/80 shadow-2xl px-4 py-2 flex items-center justify-around">
      {/* 1. Call Hotline */}
      <a
        href={hotlineLink}
        className="flex flex-col items-center gap-1 text-slate-700 hover:text-primary transition-colors py-1 flex-1"
      >
        <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center pulse-animation">
          <Phone size={18} fill="currentColor" className="stroke-none" />
        </div>
        <span className="text-[10px] font-bold">Gọi Hotline</span>
      </a>

      {/* 2. Zalo Chat */}
      <a
        href={zaloLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-slate-700 hover:text-[#0068FF] transition-colors py-1 flex-1"
      >
        <div className="w-10 h-10 bg-blue-100 text-[#0068FF] rounded-full flex items-center justify-center">
          <Send size={16} fill="currentColor" className="translate-x-[-1px] translate-y-[0px] rotate-[-25deg] stroke-none" />
        </div>
        <span className="text-[10px] font-bold">Chat Zalo</span>
      </a>

      {/* 3. Messenger Chat */}
      <a
        href={messengerLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-slate-700 hover:text-blue-500 transition-colors py-1 flex-1"
      >
        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
          <MessageCircle size={18} fill="currentColor" className="stroke-none" />
        </div>
        <span className="text-[10px] font-bold">Messenger</span>
      </a>

      {/* 4. Directions Map */}
      <a
        href={googleMapsSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-slate-700 hover:text-primary transition-colors py-1 flex-1"
      >
        <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-full flex items-center justify-center">
          <MapPin size={18} />
        </div>
        <span className="text-[10px] font-bold">Chỉ đường</span>
      </a>
    </div>
  );
};

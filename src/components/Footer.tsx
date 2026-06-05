"use client";

import React, { useEffect } from "react";
import { storeConfig } from "@/config/storeConfig";
import { Shield, CreditCard, Award, HelpCircle, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  // 1. Copy Protection Script
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      // Do not block form inputs context menu
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        return;
      }
      e.preventDefault();
      alert(`🔒 Nội dung trang web được bảo vệ bản quyền bởi ${storeConfig.info.name}.`);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        return;
      }

      // Block Ctrl+C (Copy), Ctrl+A (Select All), Ctrl+U (Source Code)
      const isCtrlC = e.ctrlKey && e.key.toLowerCase() === "c";
      const isCtrlA = e.ctrlKey && e.key.toLowerCase() === "a";
      const isCtrlU = e.ctrlKey && e.key.toLowerCase() === "u";

      if (isCtrlC || isCtrlA || isCtrlU) {
        e.preventDefault();
        alert("⚠️ Vui lòng không sao chép tài liệu hoặc nội dung của cửa hàng.");
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="w-full bg-slate-900 text-slate-400 text-xs mt-auto">
      {/* Upper Footer: 4-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1: Store Intro */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 bg-primary text-white flex items-center justify-center font-black text-sm rounded-lg">
              {storeConfig.info.logoText.charAt(0)}
            </span>
            <span className="font-extrabold text-base text-white tracking-wide uppercase">
              {storeConfig.info.name}
            </span>
          </div>
          <p className="leading-relaxed text-slate-400">
            Hệ thống siêu thị điện máy dẫn đầu về dịch vụ và chất lượng hàng hóa chính hãng tại Việt Nam. Chúng tôi cam kết mang lại mức giá cạnh tranh tốt nhất thị trường.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <a href={`tel:${storeConfig.info.hotline}`} className="flex items-center gap-2 text-white hover:text-secondary transition-colors font-bold">
              <Phone size={14} className="text-secondary" />
              <span>Hotline: {storeConfig.info.hotlineFormatted}</span>
            </a>
          </div>
        </div>

        {/* Column 2: Branches */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Hệ thống chi nhánh</h4>
          <ul className="flex flex-col gap-3">
            <li className="flex flex-col gap-0.5">
              <span className="font-bold text-slate-300">Chi nhánh Hà Nội 1:</span>
              <span className="leading-relaxed">{storeConfig.info.address}</span>
            </li>
            <li className="flex flex-col gap-0.5">
              <span className="font-bold text-slate-300">Chi nhánh Hà Nội 2:</span>
              <span>Số 456 Đường Láng, Thịnh Quang, Đống Đa, Hà Nội</span>
            </li>
            <li className="flex flex-col gap-0.5">
              <span className="font-bold text-slate-300">Chi nhánh TP. HCM:</span>
              <span>Số 789 Đường Nguyễn Thị Minh Khai, Quận 1, TP. HCM</span>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Policies */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Chính sách mua hàng</h4>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                <Shield size={12} className="text-slate-500" />
                <span>Chính sách bảo hành đổi trả</span>
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                <CreditCard size={12} className="text-slate-500" />
                <span>Hướng dẫn thanh toán trả góp</span>
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                <Award size={12} className="text-slate-500" />
                <span>Chính sách vận chuyển & lắp đặt</span>
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                <HelpCircle size={12} className="text-slate-500" />
                <span>Giải quyết khiếu nại, hỗ trợ</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Payment Badges */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Phương thức thanh toán</h4>
          <p className="leading-relaxed">
            Hỗ trợ đa dạng các hình thức thanh toán an toàn, bảo mật tuyệt đối thông tin giao dịch của khách hàng.
          </p>
          {/* Payment Badges Grid */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700">VISA</span>
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700">MASTER</span>
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700">JCB</span>
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700 bg-pink-900/40 text-pink-300 border-pink-900/60">MOMO</span>
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700 bg-blue-900/40 text-blue-300 border-blue-900/60">ZALOPAY</span>
            <span className="px-2.5 py-1.5 bg-slate-800 text-white font-bold rounded-md tracking-wider text-[10px] border border-slate-700 bg-emerald-950/40 text-emerald-300 border-emerald-900/60">COD</span>
          </div>
        </div>

      </div>

      {/* Bottom Footer: Copyright */}
      <div className="w-full bg-slate-950 py-6 px-4 border-t border-slate-800 text-center text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>
            © {currentYear} {storeConfig.info.name}. Bảo lưu mọi quyền.
          </span>
          <span className="text-[10px] text-slate-600 font-semibold tracking-wider">
            Thiết kế & Vận hành bởi Antigravity 2026 UI/UX
          </span>
        </div>
      </div>
    </footer>
  );
};

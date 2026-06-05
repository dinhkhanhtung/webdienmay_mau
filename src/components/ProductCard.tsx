"use client";

import React from "react";
import { Product } from "@/config/storeConfig";
import { useCart } from "@/context/CartContext";
import { Star, ShoppingCart, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formatVND = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  const handleViewDetail = () => {
    // Scroll smoothly to details or display an alert with detailed description
    alert(`💡 CHI TIẾT SẢN PHẨM: ${product.name}\n\n📝 Mô tả: ${product.shortDescription}\n\n⚙️ Thông số kỹ thuật:\n${product.specs.map(s => `- ${s}`).join("\n")}`);
  };

  return (
    <div 
      id={product.id}
      className="product-card-hover group bg-white border border-slate-100 flex flex-col justify-between relative overflow-hidden transition-all duration-300"
      style={{ borderRadius: "var(--radius-theme)" }}
    >
      {/* Discount Badge */}
      {product.discountPercentage > 0 && (
        <span 
          className="absolute top-3 left-3 z-10 text-white text-[10px] sm:text-xs font-black py-1 px-2.5 shadow-sm rounded-full flex items-center justify-center bg-orange-600 animate-pulse"
        >
          Giảm {product.discountPercentage}%
        </span>
      )}

      {/* Product Image & Hover Zoom */}
      <div className="w-full aspect-square bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-108 transition-all duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          {/* Quick hover overlay icon */}
        </div>
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Label */}
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
            {product.category === "tivi" ? "Tivi & Thiết bị giải trí" : 
             product.category === "tulanh" ? "Tủ lạnh gia dụng" :
             product.category === "maygiat" ? "Máy giặt cao cấp" :
             product.category === "maylanh" ? "Máy lạnh - Điều hòa" :
             product.category === "dienthoai" ? "Điện thoại thông minh" : "Máy tính - Laptop"}
          </span>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                  className="stroke-amber-400"
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-500">
              {product.rating} ({product.reviewCount} đánh giá)
            </span>
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-bold text-slate-800 line-clamp-2 mt-2 group-hover:text-primary transition-colors leading-snug h-10">
            {product.name}
          </h3>

          {/* Technical Specs Badges */}
          <div className="flex flex-wrap gap-1 mt-3">
            {product.specs.map((spec, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-slate-100 text-[10px] font-semibold text-slate-600 rounded-md border border-slate-150 hover:bg-slate-200 transition-colors"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-4 pt-3 border-t border-slate-50">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
            <span className="text-base sm:text-lg font-black text-primary leading-none">
              {formatVND(product.price)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-slate-400 line-through leading-none font-medium">
                {formatVND(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleViewDetail}
              className="py-2.5 border border-slate-200 hover:border-primary text-slate-700 hover:text-primary text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1 bg-white hover:bg-slate-50"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <Eye size={14} />
              <span>Chi tiết</span>
            </button>
            <button
              onClick={() => addToCart(product)}
              className="py-2.5 bg-primary text-white hover:opacity-90 text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1 shadow-sm hover:shadow-md cursor-pointer"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <ShoppingCart size={14} />
              <span>Mua ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { storeConfig } from "@/config/storeConfig";
import { X, Plus, Minus, Trash2, Send, ShoppingBag } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    subtotal,
    clearCart
  } = useCart();

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
    note: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
    // Clear errors when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", phone: "", address: "" };

    if (!customerInfo.name.trim()) {
      newErrors.name = "Vui lòng nhập họ tên của bạn";
      isValid = false;
    }
    if (!customerInfo.phone.trim()) {
      newErrors.phone = "Vui lòng nhập số điện thoại";
      isValid = false;
    } else if (!/^(0[3|5|7|8|9])([0-9]{8})$/.test(customerInfo.phone.trim())) {
      newErrors.phone = "Số điện thoại không đúng định dạng (VD: 0987654321)";
      isValid = false;
    }
    if (!customerInfo.address.trim()) {
      newErrors.address = "Vui lòng nhập địa chỉ nhận hàng";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const formatVND = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  const handleZaloCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    const storeNameUpper = storeConfig.info.name.toUpperCase();
    const formattedProducts = cartItems.map(
      (item) => `- ${item.quantity} x ${item.product.name} (${formatVND(item.product.price)})`
    ).join("\n");

    const message = `=== ĐƠN HÀNG MỚI (${storeNameUpper}) ===\n👤 Khách: ${customerInfo.name}\n📞 SĐT: ${customerInfo.phone}\n📍 Địa chỉ: ${customerInfo.address}${customerInfo.note ? `\n📝 Ghi chú: ${customerInfo.note}` : ""}\n🛒 Sản phẩm:\n${formattedProducts}\n💰 Tổng thanh toán: ${formatVND(subtotal)}\n===`;

    try {
      // Copy to clipboard
      await navigator.clipboard.writeText(message);
      
      // Notify customer
      alert(`🎉 Đơn hàng đã được sao chép tự động!\n\nBạn chỉ cần dán (Ctrl+V hoặc Nhấn giữ ô chat -> Dán) vào Zalo chat để gửi đơn hàng cho chúng tôi nhé.`);
      
      // Open store's Zalo Chat link in new tab
      window.open(`https://zalo.me/${storeConfig.info.zaloNumber}`, "_blank");
      
      // Clear cart and reset state
      clearCart();
      setIsCartOpen(false);
      setCustomerInfo({ name: "", phone: "", address: "", note: "" });
    } catch (err) {
      console.error("Lỗi khi sao chép đơn hàng:", err);
      // Fallback if clipboard API fails
      alert("Có lỗi xảy ra khi tự động sao chép. Bạn vui lòng chụp ảnh màn hình giỏ hàng và gửi Zalo nhé!");
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Content */}
      <div 
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2 text-primary">
            <ShoppingBag size={20} className="stroke-[2.5]" />
            <h2 className="text-base font-extrabold uppercase tracking-wide">Giỏ hàng của bạn</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-5">
          {/* Cart Items List */}
          {cartItems.length > 0 ? (
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Danh sách sản phẩm</span>
              <div className="flex flex-col gap-3">
                {cartItems.map((item) => (
                  <div 
                    key={item.product.id}
                    className="flex gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors"
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-16 h-16 object-contain bg-white p-1 rounded-lg border border-slate-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">
                        {item.product.name}
                      </h4>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-black text-primary">
                          {formatVND(item.product.price)}
                        </span>
                        
                        {/* Quantity controls */}
                        <div className="flex items-center border border-slate-200 bg-white rounded-lg overflow-hidden">
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 px-2 text-slate-500 hover:bg-slate-150 transition-colors"
                          >
                            <Minus size={10} className="stroke-[3]" />
                          </button>
                          <span className="px-2 text-xs font-black text-slate-800 text-center min-w-6">
                            {item.quantity}
                          </span>
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 px-2 text-slate-500 hover:bg-slate-150 transition-colors"
                          >
                            <Plus size={10} className="stroke-[3]" />
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Delete button */}
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-red-500 p-1 flex-shrink-0 self-start transition-colors"
                      title="Xóa sản phẩm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                <ShoppingBag size={28} />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Giỏ hàng của bạn đang trống</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-[200px]">Hãy thêm sản phẩm yêu thích của bạn từ trang chủ nhé!</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-4 py-2 bg-primary text-white text-xs font-bold transition-all"
                style={{ borderRadius: "var(--radius-theme)" }}
              >
                Tiếp tục mua sắm
              </button>
            </div>
          )}

          {/* Checkout Form (Only visible if items exist) */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-100 pt-5 mt-auto flex flex-col gap-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Thông tin đặt hàng nhanh</span>
              <form onSubmit={handleZaloCheckout} className="flex flex-col gap-3.5">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Họ và tên của bạn..."
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border text-xs focus:bg-white transition-all ${
                      errors.name ? "border-red-400 focus:border-red-400" : "border-slate-200"
                    }`}
                    style={{ borderRadius: "var(--radius-theme)" }}
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold mt-1 pl-1">{errors.name}</p>}
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Số điện thoại nhận hàng..."
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border text-xs focus:bg-white transition-all ${
                      errors.phone ? "border-red-400 focus:border-red-400" : "border-slate-200"
                    }`}
                    style={{ borderRadius: "var(--radius-theme)" }}
                  />
                  {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-1 pl-1">{errors.phone}</p>}
                </div>

                <div>
                  <input
                    type="text"
                    name="address"
                    placeholder="Địa chỉ nhận hàng chi tiết..."
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border text-xs focus:bg-white transition-all ${
                      errors.address ? "border-red-400 focus:border-red-400" : "border-slate-200"
                    }`}
                    style={{ borderRadius: "var(--radius-theme)" }}
                  />
                  {errors.address && <p className="text-[10px] text-red-500 font-bold mt-1 pl-1">{errors.address}</p>}
                </div>

                <div>
                  <textarea
                    name="note"
                    placeholder="Ghi chú thêm về đơn hàng (nếu có)..."
                    value={customerInfo.note}
                    onChange={handleInputChange}
                    rows={2}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white text-xs transition-all resize-none"
                    style={{ borderRadius: "var(--radius-theme)" }}
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer Area with Subtotal & Zalo button */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Tạm tính giỏ hàng:</span>
              <span className="text-lg font-black text-primary">{formatVND(subtotal)}</span>
            </div>
            
            <button
              onClick={handleZaloCheckout}
              className="w-full py-3.5 bg-[#0068FF] hover:bg-[#005AE0] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-[0.99] cursor-pointer"
              style={{ borderRadius: "var(--radius-theme)" }}
            >
              <Send size={16} className="animate-pulse" />
              <span>ĐẶT HÀNG QUA ZALO CHAT</span>
            </button>
            
            <div className="text-[10px] text-slate-400 text-center leading-relaxed">
              (*) Bằng việc click Đặt hàng, đơn hàng của bạn sẽ được copy để dán trực tiếp khi chat Zalo cùng shop.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

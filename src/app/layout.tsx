import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { storeConfig } from "@/config/storeConfig";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: `${storeConfig.info.name} - Siêu thị Điện máy Uy tín, Giá tốt nhất`,
  description: `Mua sắm thiết bị điện tử, điện lạnh, gia dụng chính hãng tại ${storeConfig.info.name}. Hotline hỗ trợ khách hàng nhanh chóng: ${storeConfig.info.hotlineFormatted}. Địa chỉ: ${storeConfig.info.address}.`,
  keywords: "siêu thị điện máy, mua tivi, tủ lạnh inverter, máy giặt giá rẻ, điều hòa daikin, iphone chính hãng, điện máy thái hào",
  authors: [{ name: storeConfig.info.name }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { primaryColor, secondaryColor, borderRadius } = storeConfig.styling;

  return (
    <html lang="vi" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Dynamic Styling Injection based on config */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --color-primary: ${primaryColor};
                --color-secondary: ${secondaryColor};
                --radius-theme: ${borderRadius};
              }
            `,
          }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col antialiased bg-slate-50 text-slate-900">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

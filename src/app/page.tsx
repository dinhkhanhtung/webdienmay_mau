import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { FlashSale } from "@/components/FlashSale";
import { ProductTabs } from "@/components/ProductTabs";
import { MapSection } from "@/components/MapSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomBar } from "@/components/MobileBottomBar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Top Header Navigation */}
      <Header />

      <main className="flex-grow pb-16 md:pb-0">
        {/* 2. Hero Section: Menu, Slide Promo & Trust Badges */}
        <HeroSection />

        {/* 3. Featured Categories Grid */}
        <FeaturedCategories />

        {/* 4. Flash Sale with Countdown & Items Progress */}
        <FlashSale />

        {/* 5. Tabbed Product Catalog */}
        <ProductTabs />

        {/* 6. Contact Address Map */}
        <MapSection />
      </main>

      {/* 7. Footer: Branches list, payment badges & copy protection */}
      <Footer />

      {/* 8. AJAX Shopping Cart Drawer (sliding sidebar) */}
      <CartDrawer />

      {/* 9. Mobile Bottom Contact Bar (Only visible on mobile screens) */}
      <MobileBottomBar />
    </div>
  );
}

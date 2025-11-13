"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Header() {
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-[#d4af37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#8b1538] to-[#d4af37] rounded-lg flex items-center justify-center">
              <span className="text-white text-2xl font-bold font-serif">M</span>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-[#8b1538]">Moroccan Abayas</h1>
              <p className="text-xs text-gray-600">Elegant Traditional Fashion</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[#8b1538] font-medium transition-colors">
              Home
            </Link>
            <Link href="/shop" className="text-gray-700 hover:text-[#8b1538] font-medium transition-colors">
              Shop
            </Link>
            <Link href="/cart" className="relative text-gray-700 hover:text-[#8b1538] font-medium transition-colors">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#8b1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-[#8b1538] font-medium" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/shop" className="text-gray-700 hover:text-[#8b1538] font-medium" onClick={() => setMobileMenuOpen(false)}>
                Shop
              </Link>
              <Link href="/cart" className="text-gray-700 hover:text-[#8b1538] font-medium flex items-center" onClick={() => setMobileMenuOpen(false)}>
                Cart
                {cartCount > 0 && (
                  <span className="ml-2 bg-[#8b1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

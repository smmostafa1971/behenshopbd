"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden rounded-full">
              <Image
                src="/img/logo.jpg"
                alt="BehenShopBD"
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <span className="font-semibold text-lg sm:text-xl tracking-tight text-stone-800">
              behen<span className="text-amber-700">shop</span>bd
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Home
            </a>
            <a href="#collection" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Collection
            </a>
            <a href="#story" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Our Story
            </a>
            <a href="#contact" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Contact
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-900"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden pb-4 border-t border-stone-100 pt-4 flex flex-col gap-3">
            <a href="#home" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Home
            </a>
            <a href="#collection" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Collection
            </a>
            <a href="#story" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Our Story
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

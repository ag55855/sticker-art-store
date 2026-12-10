'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b border-[#5A82A6]/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-18 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src="/logo.jpg"
              alt="Sticker Art"
              className="w-11 h-11 rounded-full object-cover border-2 border-[#F26430] shadow-md group-hover:scale-105 transition-transform"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div>
            <span className="font-black text-xl tracking-tight text-[#2B1B3D]">
              Sticker <span className="text-[#F26430]">Art</span>
            </span>
            <p className="text-[10px] font-extrabold tracking-widest text-[#5A82A6] -mt-0.5">
              EXPRESS WITH STICKERS
            </p>
          </div>
        </Link>

        {/* روابط الديسكتوب */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-extrabold text-[#2B1B3D]">
          <Link href="/" className="hover:text-[#F26430] transition-colors">
            الرئيسية
          </Link>
          <Link href="/#studio" className="hover:text-[#F26430] transition-colors">
            استوديو التصميم
          </Link>
          <Link href="/offers" className="hover:text-[#F26430] transition-colors">
            الباقات والعروض
          </Link>
          <Link href="/reviews" className="hover:text-[#F26430] transition-colors">
            آراء عملائنا
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/#studio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-l from-[#F26430] to-[#ff7b47] hover:shadow-lg hover:shadow-[#F26430]/30 text-white text-xs font-black transition-all"
          >
            <Sparkles className="w-4 h-4" /> ابدأ تصميمك الآن
          </Link>
        </div>

        {/* زرار الموبايل */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-100 text-[#2B1B3D]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* قائمة الموبايل */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b px-4 py-4 space-y-3 text-sm font-extrabold text-[#2B1B3D]">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1.5">
            الرئيسية
          </Link>
          <Link href="/#studio" onClick={() => setMobileOpen(false)} className="block py-1.5">
            استوديو التصميم
          </Link>
          <Link href="/offers" onClick={() => setMobileOpen(false)} className="block py-1.5">
            الباقات والعروض
          </Link>
          <Link href="/reviews" onClick={() => setMobileOpen(false)} className="block py-1.5">
            آراء عملائنا
          </Link>
        </div>
      )}
    </header>
  );
}
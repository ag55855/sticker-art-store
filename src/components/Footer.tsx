import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#2B1B3D] text-white py-10 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        <div className="flex items-center gap-3 text-center md:text-right">
          <img
            src="/logo.jpg"
            alt="Sticker Art"
            className="w-12 h-12 rounded-full object-cover border-2 border-[#F26430]"
          />
          <div>
            <p className="font-black text-lg">
              Sticker <span className="text-[#F26430]">Art</span>
            </p>
            <p className="text-white/70 text-xs mt-0.5">
              EXPRESS WITH STICKERS • إسكنات لابتوب وكيبورد • استيكرات 5×5 • استيكرات مدارس
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-white/85">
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
        </div>
      </div>
    </footer>
  );
}
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Gift,
  Palette,
  Tag,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DesignStudio from '@/components/DesignStudio';
import { STICKER_ART_OFFERS, STICKER_ART_IMAGES } from '@/data/stickerArtData';

interface Sticker {
  id: number;
  name: string;
  category: string;
  price: number;
  image_url: string;
}

export default function HomePage() {
  const [stickers, setStickers] = useState<Sticker[]>([]);

  useEffect(() => {
    fetch('/api/init')
      .then(() => fetch('/api/products'))
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.stickers)) setStickers(d.stickers);
      })
      .catch(() => {});
  }, []);

  const showcaseGallery = STICKER_ART_IMAGES.filter(
    (img) => img.type !== 'review' && img.type !== 'brand'
  ).slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section مبهر */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#F26430]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 -right-24 w-96 h-96 bg-[#5A82A6]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-[#5A82A6]/25 text-[#2B1B3D] font-black text-xs">
              <Sparkles className="w-4 h-4 text-[#F26430]" /> EXPRESS WITH STICKERS
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-[1.15] text-[#2B1B3D]">
              عبّر عن شخصيتك مع{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#F26430] to-[#ff7b47]">
                Sticker Art
              </span>
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl">
              إسكنات لابتوب وكيبورد بمقاس جهازك بالملّي، استيكرات قطع 5×5 (15 قطعة + 5 هدية)، استيكرات مدارس، وتنفيذ أي تصميم خاص بدون أي رسوم إضافية!
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#studio"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-l from-[#F26430] to-[#ff7b47] hover:shadow-xl hover:shadow-[#F26430]/30 text-white font-black text-sm transition-all"
              >
                <Palette className="w-5 h-5" /> جرّب استوديو التصميم
              </a>
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-[#2B1B3D]/15 text-[#2B1B3D] font-black text-sm transition-all"
              >
                <Tag className="w-4 h-4 text-[#F26430]" /> الباقات والعروض
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl">
              <div className="bg-white/90 backdrop-blur p-3.5 rounded-2xl border border-[#5A82A6]/20 shadow-sm">
                <Gift className="w-5 h-5 text-[#F26430] mb-1" />
                <p className="font-black text-xs text-[#2B1B3D]">15 + 5 هدية</p>
                <p className="text-[11px] text-slate-500">على باكدج الاستيكرات</p>
              </div>
              <div className="bg-white/90 backdrop-blur p-3.5 rounded-2xl border border-[#5A82A6]/20 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#5A82A6] mb-1" />
                <p className="font-black text-xs text-[#2B1B3D]">وتربروف وجلد</p>
                <p className="text-[11px] text-slate-500">خامات مقاومة للماء</p>
              </div>
              <div className="bg-white/90 backdrop-blur p-3.5 rounded-2xl border border-[#5A82A6]/20 shadow-sm">
                <Truck className="w-5 h-5 text-[#F26430] mb-1" />
                <p className="font-black text-xs text-[#2B1B3D]">عرض شحن مميز</p>
                <p className="text-[11px] text-slate-500">على باكدج البلاستيك</p>
              </div>
            </div>
          </motion.div>

          {/* كارت بصري متحرك في الهيرو */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="bg-white p-4 rounded-[2.5rem] shadow-2xl border-2 border-[#5A82A6]/20 animate-float-slow">
                <img
                  src="/gallery/WhatsApp Image 2026-12-09 at 4.58.46 PM (2).jpeg"
                  alt="Sticker Art Laptop Skin"
                  className="w-full h-80 object-cover rounded-[1.8rem]"
                />
                <div className="mt-4 flex items-center justify-between px-2">
                  <div>
                    <p className="font-black text-[#2B1B3D] text-base">تنفيذ أي شكل حسب الطلب</p>
                    <p className="text-xs text-slate-500 font-bold">بدون أي رسوم تصميم إضافية</p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#F26430] text-white font-black text-xs shadow">
                    جودة عالية
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* استوديو المحاكاة التفاعلي */}
      <DesignStudio availableStickers={stickers} />

      {/* أبرز العروض والباقات */}
      <section className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A82A6]/15 text-[#2B1B3D] font-black text-xs mb-2">
              <Tag className="w-4 h-4 text-[#F26430]" /> عروضنا الحصرية
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#2B1B3D]">أقوى باقات Sticker Art</h2>
          </div>
          <Link
            href="/offers"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#2B1B3D] hover:bg-[#F26430] text-white text-xs font-black transition-colors self-start"
          >
            كل الأسعار والباقات <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {STICKER_ART_OFFERS.filter((o) => o.isFeatured).map((offer) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl border-2 border-[#F26430]/25 grid sm:grid-cols-12"
            >
              <div className="sm:col-span-5">
                <img
                  src={offer.linkedImageUrl}
                  alt={offer.title}
                  className="w-full h-full min-h-[220px] object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F26430]/15 text-[#F26430] text-xs font-black mb-2">
                    {offer.badge}
                  </span>
                  <h3 className="text-xl font-black text-[#2B1B3D]">{offer.title}</h3>
                  <p className="text-2xl font-black text-[#F26430] mt-1">{offer.priceText}</p>
                  <p className="text-xs font-extrabold text-[#5A82A6] mt-1">{offer.shippingNote}</p>
                  <ul className="mt-3 space-y-1.5 text-xs font-bold text-slate-700">
                    {offer.details.slice(0, 3).map((d, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/checkout"
                  className="block text-center py-3 rounded-2xl bg-[#2B1B3D] hover:bg-[#F26430] text-white font-black text-xs transition-colors"
                >
                  اطلب العرض ده الآن
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* معرض مختارات من أعمالنا */}
      <section className="py-14 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-[#2B1B3D]">لمحة من تصميماتنا</h2>
          <p className="text-slate-500 text-sm mt-1">أشكال متنوعة للابتوب والكيبورد والمدارس</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {showcaseGallery.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#5A82A6]/15"
            >
              <img src={item.file} alt={item.label} className="w-full h-44 object-cover" />
              <div className="p-3">
                <p className="font-bold text-xs text-[#2B1B3D] truncate">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
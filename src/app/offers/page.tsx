// "use client";

// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Sparkles, Tag, Truck } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { STICKER_ART_OFFERS, STICKER_ART_IMAGES } from "@/data/stickerArtData";

// export default function OffersPage() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />

//       <main className="py-12 px-4 max-w-7xl mx-auto w-full space-y-14">
//         <div className="text-center space-y-2">
//           <h1 className="text-3xl md:text-4xl font-black text-[#2B1B3D]">
//             عروض وباقات Sticker Art
//           </h1>
//           <p className="text-slate-600 text-sm">
//             إسكنات كيبورد وضهر، استيكرات قطع 5×5 (15+5 هدية)، وعروض الشحن
//           </p>
//         </div>

//         <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {STICKER_ART_OFFERS.map((offer, idx) => (
//             <motion.div
//               key={offer.id}
//               initial={{ opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.06 }}
//               className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#5A82A6]/20 flex flex-col justify-between"
//             >
//               <div>
//                 <Image
//                   src={offer.linkedImageUrl}
//                   alt={offer.title}
//                   width={600}
//                   height={440}
//                   sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="p-6 space-y-3">
//                   <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F26430]/15 text-[#F26430] text-xs font-black">
//                     <Tag className="w-3.5 h-3.5" /> {offer.badge}
//                   </span>
//                   <h2 className="text-xl font-black text-[#2B1B3D]">
//                     {offer.title}
//                   </h2>
//                   <p className="text-base font-black text-[#5A82A6]">
//                     {offer.priceText}
//                   </p>
//                   <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
//                     <Truck className="w-4 h-4 text-[#F26430] shrink-0" />{" "}
//                     {offer.shippingText}
//                   </p>

//                   <ul className="space-y-2 pt-2 text-sm font-semibold text-slate-700">
//                     {offer.details.map((line, i) => (
//                       <li key={i} className="flex items-start gap-2">
//                         <span className="w-2 h-2 rounded-full bg-[#F26430] mt-2 shrink-0" />
//                         <span>{line}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               <div className="px-6 pb-6">
//                 <Link
//                   href="/#customizer"
//                   className="block w-full text-center py-3 rounded-2xl bg-[#2B1B3D] hover:bg-[#F26430] text-white font-black text-sm transition-colors"
//                 >
//                   جرّب واطلب العرض ده
//                 </Link>
//               </div>
//             </motion.div>
//           ))}
//         </section>

//         <section className="space-y-6">
//           <div className="flex items-center gap-2">
//             <Sparkles className="w-5 h-5 text-[#F26430]" />
//             <h2 className="text-2xl font-black text-[#2B1B3D]">
//               كل الصور والأنماط المرفقة بالأسعار
//             </h2>
//           </div>

//           <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
//             {STICKER_ART_IMAGES.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white rounded-2xl overflow-hidden shadow border"
//               >
//                 <Image
//                   src={item.file}
//                   alt={item.label}
//                   width={600}
//                   height={440}
//                   className="w-full h-44 object-cover"
//                 />
//                 <div className="p-3">
//                   <p className="font-bold text-xs text-[#2B1B3D]">
//                     {item.label}
//                   </p>
//                   {item.suggestedPrice > 0 && (
//                     <p className="text-xs font-black text-[#F26430] mt-1">
//                       {item.suggestedPrice} جنيه
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// }
'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Tag, Truck, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { STICKER_ART_OFFERS, STICKER_ART_IMAGES } from '@/data/stickerArtData';

export default function OffersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="py-12 px-4 max-w-7xl mx-auto w-full space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F26430]/15 text-[#F26430] font-black text-xs">
            <Tag className="w-4 h-4" /> قائمة الأسعار الرسمية
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-[#2B1B3D]">الباقات والعروض الحصرية</h1>
          <p className="text-slate-600 text-sm md:text-base">
            متاح تنفيذ أي شكل حسب الطلب بدون أي رسوم إضافية + متاح استيكرات مدارس
          </p>
        </div>

        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {STICKER_ART_OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`bg-white rounded-[2rem] overflow-hidden shadow-xl border-2 flex flex-col justify-between ${
                offer.isFeatured ? 'border-[#F26430]' : 'border-[#5A82A6]/20'
              }`}
            >
              <div>
                <div className="relative">
                  <img
                    src={offer.linkedImageUrl}
                    alt={offer.title}
                    className="w-full h-52 object-cover"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#2B1B3D]/90 text-white text-xs font-black">
                    {offer.badge}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="text-xl font-black text-[#2B1B3D]">{offer.title}</h2>
                  <p className="text-2xl font-black text-[#F26430]">{offer.priceText}</p>
                  <p className="text-xs font-extrabold text-[#5A82A6] flex items-center gap-1.5 bg-[#5A82A6]/10 px-3 py-2 rounded-xl">
                    <Truck className="w-4 h-4 text-[#F26430] shrink-0" /> {offer.shippingNote}
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm font-bold text-slate-700">
                    {offer.details.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 flex gap-2">
                <Link
                  href="/#studio"
                  className="flex-1 text-center py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#2B1B3D] font-black text-xs transition-colors"
                >
                  صمّم الأول
                </Link>
                <Link
                  href="/checkout"
                  className="flex-1 text-center py-3 rounded-2xl bg-[#F26430] hover:bg-[#d95322] text-white font-black text-xs transition-colors"
                >
                  اطلب الآن
                </Link>
              </div>
            </motion.div>
          ))}
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F26430]" />
            <h2 className="text-2xl font-black text-[#2B1B3D]">كتالوج التصميمات المتاحة</h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {STICKER_ART_IMAGES.filter((i) => i.type !== 'review' && i.type !== 'brand').map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow border">
                <img src={item.file} alt={item.label} className="w-full h-44 object-cover" />
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <p className="font-bold text-xs text-[#2B1B3D]">{item.label}</p>
                  {item.suggestedPrice > 0 && (
                    <span className="text-xs font-black text-[#F26430] shrink-0">
                      {item.suggestedPrice} ج
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ReviewItem {
  id: number;
  customer_name: string;
  comment: string;
  image_url: string;
  media_type?: 'image' | 'video';
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/init')
      .then(() => fetch('/api/products'))
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.reviews)) setReviews(d.reviews);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="py-12 px-4 max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#F26430]/15 text-[#F26430] font-bold text-xs">
            <MessageSquareQuote className="w-4 h-4" /> صفحة الريفيوهات
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-[#2B1B3D]">
            آراء العملاء وصور وفيديوهات التنفيذ
          </h1>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            تقييمات حقيقية وصور وفيديوهات من عملاء Sticker Art بعد استلام الإسكنات والاستيكرات.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-sm font-bold text-slate-500">جاري تحميل الريفيوهات...</div>
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border text-sm text-slate-500">
            لا توجد ريفيوهات مضافة بعد. يمكنك إضافتها من صفحة الداش بورد.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <motion.div
                key={rev.id}
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#5A82A6]/20 flex flex-col"
              >
                {rev.media_type === 'video' ? (
                  <div className="relative bg-black">
                    <video
                      src={rev.image_url}
                      controls
                      playsInline
                      className="w-full h-64 object-cover"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-bold">
                      <PlayCircle className="w-3.5 h-3.5 text-[#F26430]" /> فيديو
                    </span>
                  </div>
                ) : (
                  <Image
                    src={rev.image_url}
                    alt={rev.customer_name}
                    width={640}
                    height={256}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                    className="w-full h-64 object-cover"
                  />
                )}

                <div className="p-5 space-y-1.5">
                  <p className="font-black text-[#2B1B3D] text-sm">{rev.customer_name}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{rev.comment}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
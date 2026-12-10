'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag, Truck, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ORDER_OPTIONS = [
  {
    id: 'bundle_plastic',
    name: 'عرض الإسكن البلاستيك (كيبورد + ضهر بلاستيك + بادة ماوس)',
    price: 450,
    isPlasticShippingPromo: true,
    note: 'شامل الشحن للقاهرة والجيزة • شحن المحافظات 25 جنيه فقط',
  },
  {
    id: 'bundle_full_leather',
    name: 'عرض الإسكن الكامل للابتوب شفاف جلد (كيبورد + ضهر + ماوس باد + أمامي)',
    price: 500,
    isPlasticShippingPromo: false,
    note: 'العرض لا يشمل الشحن',
  },
  {
    id: 'keyboard_jack',
    name: 'إسكن كيبورد — ماتريل جاك (عرض خاص بدل 200ج)',
    price: 150,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'keyboard_vinyl',
    name: 'إسكن كيبورد — ماتريل فينيل (عرض خاص بدل 250ج)',
    price: 200,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'keyboard_transparent',
    name: 'إسكن كيبورد — شفاف',
    price: 250,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'back_jack',
    name: 'إسكن ضهر لابتوب — ماتريل جاك ورق فقط',
    price: 150,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'back_waterproof',
    name: 'إسكن ضهر لابتوب — ماتريل بلاستيك وتربروف',
    price: 170,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'back_thick_transparent',
    name: 'إسكن ضهر لابتوب — شفاف ماتريل سميك',
    price: 250,
    isPlasticShippingPromo: false,
    note: 'تُضاف مصاريف الشحن حسب المحافظة',
  },
  {
    id: 'diecut_jack',
    name: 'باكدج استيكرات قطع 5×5 (15 قطعة + 5 هدية) — جاك ورق',
    price: 100,
    isPlasticShippingPromo: false,
    note: 'متاح استيكرات مدارس وأي شكل حسب الطلب مجاناً',
  },
  {
    id: 'diecut_waterproof',
    name: 'باكدج استيكرات قطع 5×5 (15 قطعة + 5 هدية) — بلاستيك وتربروف',
    price: 150,
    isPlasticShippingPromo: false,
    note: 'متاح استيكرات مدارس وأي شكل حسب الطلب مجاناً',
  },
  {
    id: 'diecut_leather',
    name: 'باكدج استيكرات قطع 5×5 (15 قطعة + 5 هدية) — شفاف جلد وتربروف',
    price: 200,
    isPlasticShippingPromo: false,
    note: 'متاح استيكرات مدارس وأي شكل حسب الطلب مجاناً',
  },
];

export default function CheckoutPage() {
  const [draft, setDraft] = useState<any>(null);
  const [selectedOption, setSelectedOption] = useState(ORDER_OPTIONS[0]);
  const [region, setRegion] = useState<'cairo_giza' | 'governorates'>('cairo_giza');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem('sticker_art_checkout_draft');
    if (raw) {
      try {
        setDraft(JSON.parse(raw));
      } catch {}
    }
  }, []);

  // حساب الشحن بدقة حسب العرض
  const getShippingCost = () => {
    if (selectedOption.isPlasticShippingPromo) {
      return region === 'cairo_giza' ? 0 : 25;
    }
    return region === 'cairo_giza' ? 50 : 75;
  };

  const shippingCost = getShippingCost();
  const totalPrice = selectedOption.price + shippingCost;

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_address: `${customerAddress}${notes ? ` — ملاحظات: ${notes}` : ''}`,
          governorate: region === 'cairo_giza' ? 'القاهرة / الجيزة' : 'باقي المحافظات',
          laptop_size: draft?.dimensions || 'مقاس قياسي',
          material_type: selectedOption.name,
          total_price: totalPrice,
          design_preview_base64: draft?.previewDataUrl || '',
          items_json: draft?.items || [],
        }),
      });

      if (res.ok) {
        sessionStorage.removeItem('sticker_art_checkout_draft');
        setCompleted(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="py-12 px-4 max-w-5xl mx-auto w-full">
        {completed ? (
          <div className="bg-white rounded-[2.5rem] p-10 md:p-14 text-center shadow-xl border border-emerald-200 max-w-xl mx-auto space-y-5">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
            <h1 className="text-3xl font-black text-[#2B1B3D]">تم تأكيد طلبك بنجاح!</h1>
            <p className="text-slate-600 text-sm leading-relaxed">
              وصلنا تصميمك وبياناتك بالكامل، وهنتواصل معاك على الواتساب لتأكيد المقاس قبل الطباعة مباشرة.
            </p>
            <div className="pt-3 flex justify-center gap-3">
              <Link
                href="/"
                className="px-6 py-3 rounded-2xl bg-[#2B1B3D] text-white text-xs font-black"
              >
                العودة للرئيسية
              </Link>
              <Link
                href="/offers"
                className="px-6 py-3 rounded-2xl bg-[#F26430] text-white text-xs font-black"
              >
                تصفح باقي العروض
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* ملخص التصميم والباقة */}
            <div className="md:col-span-5 bg-white rounded-[2rem] p-6 shadow-lg border border-[#5A82A6]/20 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F26430]" /> ملخص تصميمك
                </h2>
                <Link href="/#studio" className="text-xs font-bold text-[#5A82A6] hover:underline flex items-center gap-1">
                  <ArrowRight className="w-3.5 h-3.5" /> تعديل التصميم
                </Link>
              </div>

              {draft?.previewDataUrl ? (
                <div className="rounded-2xl overflow-hidden border bg-slate-900 p-2">
                  <img
                    src={draft.previewDataUrl}
                    alt="تصميمك"
                    className="w-full h-48 object-contain rounded-xl"
                  />
                </div>
              ) : (
                <div className="rounded-2xl bg-slate-50 border p-6 text-center text-xs text-slate-500">
                  يمكنك إرسال صورة التصميم أو تفاصيله في الملاحظات أو على واتساب بعد تأكيد الطلب.
                </div>
              )}

              {draft && (
                <div className="text-xs bg-slate-50 p-3.5 rounded-2xl space-y-1 font-bold text-[#2B1B3D]">
                  <p>القطعة: {draft.surfaceName}</p>
                  <p>المقاس: {draft.dimensions}</p>
                </div>
              )}

              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>سعر الباقة / المنتج:</span>
                  <span>{selectedOption.price} جنيه</span>
                </div>
                <div className="flex justify-between font-bold text-slate-600">
                  <span>مصاريف الشحن:</span>
                  <span>{shippingCost === 0 ? 'مجاناً (شامل العرض)' : `${shippingCost} جنيه`}</span>
                </div>
                <div className="flex justify-between font-black text-lg text-[#2B1B3D] pt-2 border-t">
                  <span>الإجمالي النهائي:</span>
                  <span className="text-[#F26430]">{totalPrice} جنيه</span>
                </div>
              </div>
            </div>

            {/* بيانات التوصيل والاختيار */}
            <form
              onSubmit={handleConfirmOrder}
              className="md:col-span-7 bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-[#F26430]/25 space-y-5"
            >
              <h1 className="text-2xl font-black text-[#2B1B3D] flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-[#F26430]" /> إتمام الطلب والتوصيل
              </h1>

              <div>
                <label className="block text-xs font-extrabold text-[#2B1B3D] mb-1.5">
                  اختار الباقة أو الماتريال المطلوب
                </label>
                <select
                  value={selectedOption.id}
                  onChange={(e) =>
                    setSelectedOption(ORDER_OPTIONS.find((o) => o.id === e.target.value) || ORDER_OPTIONS[0])
                  }
                  className="w-full rounded-2xl border border-slate-300 p-3 text-xs font-extrabold bg-slate-50"
                >
                  {ORDER_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name} — ({opt.price} جنيه)
                    </option>
                  ))}
                </select>
                <p className="text-[11px] font-bold text-[#5A82A6] mt-1.5 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#F26430]" /> {selectedOption.note}
                </p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#2B1B3D] mb-1.5">
                  منطقة التوصيل
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRegion('cairo_giza')}
                    className={`p-3 rounded-2xl border-2 text-xs font-black transition-all ${
                      region === 'cairo_giza'
                        ? 'border-[#F26430] bg-[#F26430]/10 text-[#2B1B3D]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    القاهرة والجيزة
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegion('governorates')}
                    className={`p-3 rounded-2xl border-2 text-xs font-black transition-all ${
                      region === 'governorates'
                        ? 'border-[#F26430] bg-[#F26430]/10 text-[#2B1B3D]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    باقي المحافظات
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">الاسم بالكامل</label>
                  <input
                    required
                    type="text"
                    placeholder="اكتب اسمك"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-2xl border p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">رقم الواتساب / الموبايل</label>
                  <input
                    required
                    type="tel"
                    placeholder="01xxxxxxxxx"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-2xl border p-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">العنوان بالتفصيل</label>
                <textarea
                  required
                  rows={2}
                  placeholder="المحافظة - المنطقة - اسم الشارع - رقم العمارة"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full rounded-2xl border p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  ملاحظات إضافية (موديل اللابتوب أو طلب شكل خاص)
                </label>
                <input
                  type="text"
                  placeholder="مثال: Dell G15 أو عايز استيكرات مدارس..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-2xl border p-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#F26430] to-[#ff7b47] hover:shadow-xl text-white font-black text-base transition-all"
              >
                {submitting ? 'جاري تسجيل طلبك...' : `تأكيد الطلب الآن (${totalPrice} جنيه)`}
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
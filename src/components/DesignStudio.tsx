// "use client";

// import React, { useState, useRef } from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import {
//   RotateCw,
//   ZoomIn,
//   ZoomOut,
//   Trash2,
//   Sparkles,
//   Laptop,
//   CheckCircle2,
//   ShoppingBag,
//   Layers,
// } from "lucide-react";

// interface StickerItem {
//   id: number;
//   name: string;
//   image_url: string;
//   price: number;
// }

// interface PlacedSticker {
//   uid: string;
//   stickerId: number;
//   name: string;
//   image_url: string;
//   x: number;
//   y: number;
//   scale: number;
//   rotation: number;
// }

// const LAPTOP_SIZES = [
//   { label: "13.3 بوصة (30.4 × 21.2 سم)", widthCm: 30.4, heightCm: 21.2 },
//   { label: "14 بوصة (32.4 × 22.5 سم)", widthCm: 32.4, heightCm: 22.5 },
//   { label: "15.6 بوصة (36.0 × 24.5 سم)", widthCm: 36.0, heightCm: 24.5 },
//   { label: "17.3 بوصة (39.5 × 26.8 سم)", widthCm: 39.5, heightCm: 26.8 },
// ];

// const LAPTOP_COLORS = [
//   { name: "أسود مط", hex: "#1E1E24" },
//   { name: "فضي", hex: "#D8DCE3" },
//   { name: "كحلي", hex: "#1B2845" },
//   { name: "أبيض", hex: "#F8F9FA" },
//   { name: "بينك", hex: "#F4C2C2" },
// ];

// const MATERIALS = [
//   { id: "jack_skin", name: "إسكن ضهر ماتريل جاك ورق", basePrice: 150 },
//   { id: "waterproof_skin", name: "إسكن ضهر بلاستيك وتربروف", basePrice: 170 },
//   {
//     id: "thick_transparent_skin",
//     name: "إسكن ضهر شفاف ماتريل سميك",
//     basePrice: 250,
//   },
//   {
//     id: "keyboard_jack",
//     name: "كيبورد ماتريل جاك (عرض خاص بدل 200)",
//     basePrice: 150,
//   },
//   {
//     id: "keyboard_vinyl",
//     name: "كيبورد ماتريل فينيل (عرض خاص بدل 250)",
//     basePrice: 200,
//   },
//   { id: "keyboard_transparent", name: "كيبورد شفاف", basePrice: 250 },
//   {
//     id: "pack_15_5_jack",
//     name: "باكدج 15+5 هدية (5×5) جاك ورق",
//     basePrice: 100,
//   },
//   {
//     id: "pack_15_5_wp",
//     name: "باكدج 15+5 هدية (5×5) بلاستيك وتربروف",
//     basePrice: 150,
//   },
//   {
//     id: "pack_15_5_leather",
//     name: "باكدج 15+5 هدية (5×5) شفاف جلد وتربروف",
//     basePrice: 200,
//   },
//   {
//     id: "bundle_plastic",
//     name: "عرض الإسكن البلاستيك (كيبورد + ضهر بلاستيك + بادة ماوس)",
//     basePrice: 450,
//   },
//   {
//     id: "bundle_full_leather",
//     name: "عرض الإسكن الكامل شفاف جلد (كيبورد + ضهر + ماوس باد + أمامي)",
//     basePrice: 500,
//   },
// ];

// export default function LaptopCustomizer({
//   availableStickers,
// }: {
//   availableStickers: StickerItem[];
// }) {
//   const [selectedSizeIdx, setSelectedSizeIdx] = useState(2);
//   const [customWidth, setCustomWidth] = useState(36);
//   const [customHeight, setCustomHeight] = useState(24.5);
//   const [useCustomSize, setUseCustomSize] = useState(false);

//   const [laptopColor, setLaptopColor] = useState(LAPTOP_COLORS[0].hex);
//   const [material, setMaterial] = useState(MATERIALS[1]);
//   const [placed, setPlaced] = useState<PlacedSticker[]>([]);
//   const [activeUid, setActiveUid] = useState<string | null>(null);
//   const stickerIdCounter = useRef(0);

//   const [customerName, setCustomerName] = useState("");
//   const [customerPhone, setCustomerPhone] = useState("");
//   const [customerAddress, setCustomerAddress] = useState("");
//   const [governorate, setGovernorate] = useState("القاهرة / الجيزة");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [orderDone, setOrderDone] = useState(false);

//   const currentWidth = useCustomSize
//     ? customWidth
//     : LAPTOP_SIZES[selectedSizeIdx].widthCm;
//   const currentHeight = useCustomSize
//     ? customHeight
//     : LAPTOP_SIZES[selectedSizeIdx].heightCm;
//   const aspectRatio = Math.max(
//     1.1,
//     Math.min(1.8, currentWidth / Math.max(15, currentHeight)),
//   );

//   const addStickerToLaptop = (st: StickerItem) => {
//     const uid = `${st.id}-${++stickerIdCounter.current}`;
//     setPlaced((prev) => [
//       ...prev,
//       {
//         uid,
//         stickerId: st.id,
//         name: st.name,
//         image_url: st.image_url,
//         x: 35 + (prev.length % 5) * 22,
//         y: 30 + (prev.length % 4) * 22,
//         scale: 1,
//         rotation: 0,
//       },
//     ]);
//     setActiveUid(uid);
//   };

//   const updateActiveSticker = (delta: Partial<PlacedSticker>) => {
//     if (!activeUid) return;
//     setPlaced((prev) =>
//       prev.map((item) =>
//         item.uid === activeUid ? { ...item, ...delta } : item,
//       ),
//     );
//   };

//   const removeActiveSticker = () => {
//     if (!activeUid) return;
//     setPlaced((prev) => prev.filter((item) => item.uid !== activeUid));
//     setActiveUid(null);
//   };

//   const shippingCost = governorate === "محافظات أخرى" ? 25 : 0;
//   const totalPrice = material.basePrice + shippingCost;

//   const handleSubmitOrder = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!customerName || !customerPhone || !customerAddress) return;
//     setIsSubmitting(true);
//     setActiveUid(null);

//     try {
//       await new Promise((r) => setTimeout(r, 150));
//       const previewDataUrl = "";

//       const res = await fetch("/api/orders", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           customer_name: customerName,
//           customer_phone: customerPhone,
//           customer_address: customerAddress,
//           governorate,
//           laptop_size: `${currentWidth} × ${currentHeight} سم`,
//           material_type: material.name,
//           total_price: totalPrice,
//           design_preview_base64: previewDataUrl,
//           items_json: placed.map((p) => ({
//             name: p.name,
//             scale: p.scale,
//             rotation: p.rotation,
//           })),
//         }),
//       });

//       if (res.ok) {
//         setOrderDone(true);
//       }
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const activeStickerObj = placed.find((p) => p.uid === activeUid);

//   return (
//     <section id="customizer" className="py-14 px-4 max-w-7xl mx-auto">
//       <div className="text-center mb-10">
//         <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F26430]/15 text-[#F26430] font-bold text-sm mb-3">
//           <Sparkles className="w-4 h-4" /> صمّم ستايل لابتوبك بنفسك
//         </span>
//         <h2 className="text-3xl md:text-4xl font-black text-[#2B1B3D]">
//           حط مقاس لابتوبك وجرّب الأشكال والأنماط بنفسك
//         </h2>
//         <p className="text-slate-600 mt-2">
//           تنفيذ أي شكل حسب الطلب بدون أي رسوم إضافية
//         </p>
//       </div>

//       <div className="grid lg:grid-cols-12 gap-8 items-start">
//         <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-xl border-2 border-[#5A82A6]/20 space-y-6">
//           <div>
//             <label className="flex items-center gap-2 font-bold text-[#2B1B3D] mb-2">
//               <Laptop className="w-5 h-5 text-[#F26430]" /> 1. مقاس اللابتوب
//             </label>
//             <select
//               disabled={useCustomSize}
//               value={selectedSizeIdx}
//               onChange={(e) => setSelectedSizeIdx(Number(e.target.value))}
//               className="w-full rounded-xl border border-slate-300 p-2.5 text-sm font-semibold outline-none"
//             >
//               {LAPTOP_SIZES.map((sz, i) => (
//                 <option key={i} value={i}>
//                   {sz.label}
//                 </option>
//               ))}
//             </select>

//             <label className="flex items-center gap-2 mt-2 text-xs text-slate-600 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={useCustomSize}
//                 onChange={(e) => setUseCustomSize(e.target.checked)}
//                 className="accent-[#F26430]"
//               />
//               إدخال مقاس مخصص بالسنتيمتر (سم)
//             </label>

//             {useCustomSize && (
//               <div className="grid grid-cols-2 gap-2 mt-2">
//                 <div>
//                   <span className="text-xs text-slate-500">العرض (سم)</span>
//                   <input
//                     type="number"
//                     value={customWidth}
//                     onChange={(e) => setCustomWidth(Number(e.target.value))}
//                     className="w-full border rounded-lg p-1.5 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <span className="text-xs text-slate-500">الطول (سم)</span>
//                   <input
//                     type="number"
//                     value={customHeight}
//                     onChange={(e) => setCustomHeight(Number(e.target.value))}
//                     className="w-full border rounded-lg p-1.5 text-sm"
//                   />
//                 </div>
//               </div>
//             )}
//           </div>

//           <div>
//             <span className="block font-bold text-[#2B1B3D] mb-2 text-sm">
//               2. لون اللابتوب
//             </span>
//             <div className="flex gap-3">
//               {LAPTOP_COLORS.map((c) => (
//                 <button
//                   key={c.hex}
//                   type="button"
//                   title={c.name}
//                   onClick={() => setLaptopColor(c.hex)}
//                   style={{ backgroundColor: c.hex }}
//                   className={`w-8 h-8 rounded-full border-2 transition-transform ${
//                     laptopColor === c.hex
//                       ? "scale-125 border-[#F26430] ring-2 ring-[#F26430]/40"
//                       : "border-slate-300"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>

//           <div>
//             <span className="block font-bold text-[#2B1B3D] mb-2 text-sm">
//               3. اضغط لإضافة الشكل ({availableStickers.length})
//             </span>
//             <div className="grid grid-cols-3 gap-2.5 max-h-64 overflow-y-auto p-2 bg-slate-50 rounded-2xl border">
//               {availableStickers.map((st) => (
//                 <motion.button
//                   key={st.id}
//                   type="button"
//                   whileHover={{ scale: 1.07 }}
//                   whileTap={{ scale: 0.94 }}
//                   onClick={() => addStickerToLaptop(st)}
//                   className="bg-white p-2 rounded-xl shadow-sm border hover:border-[#F26430] flex flex-col items-center"
//                 >
//                   <Image
//                     src={st.image_url}
//                     alt={st.name}
//                     width={56}
//                     height={56}
//                     className="w-14 h-14 object-cover rounded-lg"
//                     crossOrigin="anonymous"
//                   />
//                   <span className="text-[10px] font-bold text-slate-700 truncate w-full text-center mt-1">
//                     {st.name}
//                   </span>
//                 </motion.button>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="lg:col-span-5 flex flex-col items-center">
//           <div className="flex items-center gap-2 bg-[#2B1B3D] text-white px-4 py-2 rounded-full shadow-lg mb-4">
//             <span className="text-xs font-semibold ml-2">أدوات الشكل:</span>
//             <button
//               type="button"
//               disabled={!activeStickerObj}
//               onClick={() =>
//                 activeStickerObj &&
//                 updateActiveSticker({
//                   scale: Math.min(2.4, activeStickerObj.scale + 0.15),
//                 })
//               }
//               className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-40"
//             >
//               <ZoomIn className="w-4 h-4" />
//             </button>
//             <button
//               type="button"
//               disabled={!activeStickerObj}
//               onClick={() =>
//                 activeStickerObj &&
//                 updateActiveSticker({
//                   scale: Math.max(0.4, activeStickerObj.scale - 0.15),
//                 })
//               }
//               className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-40"
//             >
//               <ZoomOut className="w-4 h-4" />
//             </button>
//             <button
//               type="button"
//               disabled={!activeStickerObj}
//               onClick={() =>
//                 activeStickerObj &&
//                 updateActiveSticker({
//                   rotation: (activeStickerObj.rotation + 15) % 360,
//                 })
//               }
//               className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-40"
//             >
//               <RotateCw className="w-4 h-4" />
//             </button>
//             <button
//               type="button"
//               disabled={!activeStickerObj}
//               onClick={removeActiveSticker}
//               className="p-1.5 hover:bg-red-500 rounded-full disabled:opacity-40 text-red-300"
//             >
//               <Trash2 className="w-4 h-4" />
//             </button>
//           </div>

//           <div
//             onClick={() => setActiveUid(null)}
//             style={{
//               backgroundColor: laptopColor,
//               aspectRatio: `${aspectRatio} / 1`,
//             }}
//             className="relative w-full max-w-lg rounded-2xl shadow-2xl border-4 border-slate-700/40 overflow-hidden transition-all duration-300 flex items-center justify-center"
//           >
//             <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/15 pointer-events-none" />
//             <span className="absolute bottom-2 left-3 text-[11px] font-mono px-2 py-0.5 rounded bg-black/50 text-white pointer-events-none">
//               {currentWidth} × {currentHeight} cm
//             </span>

//             {placed.length === 0 && (
//               <div className="text-center text-white/60 pointer-events-none px-6">
//                 <Layers className="w-10 h-10 mx-auto mb-2 opacity-60" />
//                 <p className="text-sm font-bold">
//                   اسحب أو اضغط على أي شكل لإضافته على اللابتوب
//                 </p>
//               </div>
//             )}

//             {placed.map((item) => (
//               <motion.div
//                 key={item.uid}
//                 drag
//                 dragMomentum={false}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setActiveUid(item.uid);
//                 }}
//                 style={{
//                   left: item.x,
//                   top: item.y,
//                   scale: item.scale,
//                   rotate: item.rotation,
//                 }}
//                 className={`absolute cursor-grab active:cursor-grabbing select-none p-1 rounded-lg ${
//                   activeUid === item.uid
//                     ? "ring-2 ring-[#F26430] bg-white/10"
//                     : ""
//                 }`}
//               >
//                 <Image
//                   src={item.image_url}
//                   alt={item.name}
//                   width={80}
//                   height={80}
//                   draggable={false}
//                   crossOrigin="anonymous"
//                   className="w-20 h-20 object-cover rounded-lg shadow-md pointer-events-none"
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>

//         <div className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-xl border-2 border-[#F26430]/30">
//           {orderDone ? (
//             <div className="text-center py-8 space-y-3">
//               <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
//               <h3 className="text-xl font-black text-[#2B1B3D]">
//                 تم استلام طلبك وتصميمك!
//               </h3>
//               <p className="text-sm text-slate-600">
//                 الطلب وصل للوحة التحكم مع صورة التصميم النهائي.
//               </p>
//               <button
//                 type="button"
//                 onClick={() => setOrderDone(false)}
//                 className="mt-4 px-5 py-2 rounded-xl bg-[#5A82A6] text-white font-bold text-sm"
//               >
//                 تصميم جديد
//               </button>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmitOrder} className="space-y-4">
//               <h3 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
//                 <ShoppingBag className="w-5 h-5 text-[#F26430]" /> إرسال الطلب
//               </h3>

//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">
//                   الماتريال / العرض
//                 </label>
//                 <select
//                   value={material.id}
//                   onChange={(e) =>
//                     setMaterial(
//                       MATERIALS.find((m) => m.id === e.target.value) ||
//                         MATERIALS[0],
//                     )
//                   }
//                   className="w-full rounded-xl border p-2 text-xs font-bold"
//                 >
//                   {MATERIALS.map((m) => (
//                     <option key={m.id} value={m.id}>
//                       {m.name} ({m.basePrice} ج)
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">
//                   الشحن
//                 </label>
//                 <select
//                   value={governorate}
//                   onChange={(e) => setGovernorate(e.target.value)}
//                   className="w-full rounded-xl border p-2 text-xs font-bold"
//                 >
//                   <option value="القاهرة / الجيزة">
//                     القاهرة / الجيزة (0 ج)
//                   </option>
//                   <option value="محافظات أخرى">محافظات أخرى (+25 ج)</option>
//                 </select>
//               </div>

//               <div className="bg-[#5A82A6]/10 p-3 rounded-2xl flex justify-between items-center">
//                 <span className="text-xs font-bold text-[#2B1B3D]">
//                   الإجمالي:
//                 </span>
//                 <span className="text-xl font-black text-[#F26430]">
//                   {totalPrice} ج
//                 </span>
//               </div>

//               <input
//                 required
//                 type="text"
//                 placeholder="الاسم"
//                 value={customerName}
//                 onChange={(e) => setCustomerName(e.target.value)}
//                 className="w-full rounded-xl border p-2.5 text-sm"
//               />
//               <input
//                 required
//                 type="tel"
//                 placeholder="رقم الموبايل / واتساب"
//                 value={customerPhone}
//                 onChange={(e) => setCustomerPhone(e.target.value)}
//                 className="w-full rounded-xl border p-2.5 text-sm"
//               />
//               <textarea
//                 required
//                 rows={2}
//                 placeholder="العنوان"
//                 value={customerAddress}
//                 onChange={(e) => setCustomerAddress(e.target.value)}
//                 className="w-full rounded-xl border p-2.5 text-sm"
//               />

//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="w-full py-3 rounded-2xl bg-[#F26430] hover:bg-[#d95322] text-white font-black shadow-lg"
//               >
//                 {isSubmitting ? "جاري الحفظ..." : "تأكيد وطلب التصميم"}
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import {
  RotateCw,
  ZoomIn,
  ZoomOut,
  Trash2,
  Sparkles,
  Upload,
  Link2,
  Type,
  ArrowLeft,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';

interface StickerItem {
  id: number;
  name: string;
  image_url: string;
  price: number;
}

interface CanvasElement {
  uid: string;
  kind: 'image' | 'text';
  content: string; // image URL or text string
  label: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color?: string;
  bgColor?: string;
}

const SURFACE_TYPES = [
  { id: 'laptop-back', name: 'ضهر لابتوب (Back Skin)', aspect: 1.5, defaultWidth: 36, defaultHeight: 24.5 },
  { id: 'keyboard', name: 'كيبورد لابتوب (Keyboard Skin)', aspect: 2.2, defaultWidth: 34, defaultHeight: 15 },
  { id: 'mousepad', name: 'بادة ماوس (Mouse Pad)', aspect: 1.25, defaultWidth: 25, defaultHeight: 20 },
  { id: 'sticker-pack', name: 'لوحة استيكرات قطع (5×5 سم)', aspect: 1.1, defaultWidth: 20, defaultHeight: 20 },
];

const SURFACE_COLORS = [
  { name: 'أسود فحمي', hex: '#18181B' },
  { name: 'فضي معدني', hex: '#E2E8F0' },
  { name: 'كحلي ليلي', hex: '#1E293B' },
  { name: 'أبيض لؤلؤي', hex: '#FFFFFF' },
  { name: 'موف هادي', hex: '#DDD6FE' },
  { name: 'بينك باستيل', hex: '#FCE7F3' },
];

const TEXT_COLORS = ['#FFFFFF', '#18181B', '#F26430', '#38BDF8', '#FACC15', '#F472B6', '#4ADE80'];

export default function DesignStudio({ availableStickers }: { availableStickers: StickerItem[] }) {
  const router = useRouter();
  const canvasRef = useRef<HTMLDivElement>(null);

  const [surface, setSurface] = useState(SURFACE_TYPES[0]);
  const [surfaceColor, setSurfaceColor] = useState(SURFACE_COLORS[0].hex);
  const [widthCm, setWidthCm] = useState(36);
  const [heightCm, setHeightCm] = useState(24.5);

  const [activeTab, setActiveTab] = useState<'gallery' | 'upload' | 'text'>('gallery');
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [activeUid, setActiveUid] = useState<string | null>(null);

  // حالات الإضافة من النت أو نص
  const [webImageUrl, setWebImageUrl] = useState('');
  const [customText, setCustomText] = useState('');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [textWithBadge, setTextWithBadge] = useState(true);
  const [preparingCheckout, setPreparingCheckout] = useState(false);

  const handleSurfaceChange = (s: typeof SURFACE_TYPES[0]) => {
    setSurface(s);
    setWidthCm(s.defaultWidth);
    setHeightCm(s.defaultHeight);
  };

  const addElement = (el: Omit<CanvasElement, 'uid' | 'x' | 'y' | 'scale' | 'rotation'>) => {
    const uid = `el-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setElements((prev) => [
      ...prev,
      {
        ...el,
        uid,
        x: 40 + (prev.length % 5) * 20,
        y: 35 + (prev.length % 4) * 20,
        scale: 1,
        rotation: 0,
      },
    ]);
    setActiveUid(uid);
  };

  const handleLocalFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        addElement({
          kind: 'image',
          content: reader.result,
          label: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddWebUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!webImageUrl.trim()) return;
    addElement({
      kind: 'image',
      content: webImageUrl.trim(),
      label: 'صورة من الإنترنت',
    });
    setWebImageUrl('');
  };

  const handleAddText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    addElement({
      kind: 'text',
      content: customText.trim(),
      label: `نص: ${customText.trim()}`,
      color: textColor,
      bgColor: textWithBadge ? 'rgba(0,0,0,0.55)' : 'transparent',
    });
    setCustomText('');
  };

  const updateActive = (delta: Partial<CanvasElement>) => {
    if (!activeUid) return;
    setElements((prev) => prev.map((item) => (item.uid === activeUid ? { ...item, ...delta } : item)));
  };

  const removeActive = () => {
    if (!activeUid) return;
    setElements((prev) => prev.filter((item) => item.uid !== activeUid));
    setActiveUid(null);
  };

  const handleProceedToCheckout = async () => {
    setPreparingCheckout(true);
    setActiveUid(null);

    try {
      await new Promise((r) => setTimeout(r, 150));
      let previewDataUrl = '';
      if (canvasRef.current) {
        const canvas = await html2canvas(canvasRef.current, {
          useCORS: true,
          allowTaint: true,
          backgroundColor: null,
          scale: 2,
        });
        previewDataUrl = canvas.toDataURL('image/png');
      }

      const draftOrder = {
        surfaceName: surface.name,
        dimensions: `${widthCm} × ${heightCm} سم`,
        previewDataUrl,
        items: elements.map((el) => ({
          label: el.label,
          kind: el.kind,
          scale: el.scale,
          rotation: el.rotation,
        })),
      };

      sessionStorage.setItem('sticker_art_checkout_draft', JSON.stringify(draftOrder));
      router.push('/checkout');
    } catch {
      // في حالة وجود صورة خارجية تمنع CORS نحفظ البيانات بدون لقطة
      const fallbackDraft = {
        surfaceName: surface.name,
        dimensions: `${widthCm} × ${heightCm} سم`,
        previewDataUrl: '',
        items: elements.map((el) => ({
          label: el.label,
          kind: el.kind,
          scale: el.scale,
          rotation: el.rotation,
        })),
      };
      sessionStorage.setItem('sticker_art_checkout_draft', JSON.stringify(fallbackDraft));
      router.push('/checkout');
    } finally {
      setPreparingCheckout(false);
    }
  };

  const activeObj = elements.find((el) => el.uid === activeUid);

  return (
    <section id="studio" className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F26430]/15 text-[#F26430] font-black text-xs mb-3">
          <Sparkles className="w-4 h-4" /> محاكاة تفاعلية حية
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-[#2B1B3D]">
          استوديو التصميم الخاص بك
        </h2>
        <p className="text-slate-600 mt-3 text-sm md:text-base">
          ارفع صورتك المفضلة، هات صورة من النت، اكتب جملتك، أو اختار من تصميماتنا وشوف شكلها على حاجتك قبل ما تطلب!
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* لوحة الأدوات والاختيارات (يمين) */}
        <div className="lg:col-span-5 bg-white rounded-[2rem] p-6 shadow-xl border border-[#5A82A6]/20 space-y-6">
          {/* 1. اختيار القطعة */}
          <div>
            <label className="block text-xs font-black text-[#5A82A6] uppercase mb-2">
              1. اختار القطعة اللي عايز تصممها
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SURFACE_TYPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSurfaceChange(s)}
                  className={`p-3 rounded-2xl text-right text-xs font-extrabold border-2 transition-all ${
                    surface.id === s.id
                      ? 'border-[#F26430] bg-[#F26430]/10 text-[#2B1B3D]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3 bg-slate-50 p-3 rounded-2xl border">
              <div>
                <span className="text-[11px] font-bold text-slate-500 block">العرض (سم)</span>
                <input
                  type="number"
                  step="0.5"
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full mt-1 bg-white border rounded-xl px-3 py-1.5 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-500 block">الطول (سم)</span>
                <input
                  type="number"
                  step="0.5"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full mt-1 bg-white border rounded-xl px-3 py-1.5 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* 2. لون الخلفية */}
          <div>
            <label className="block text-xs font-black text-[#5A82A6] uppercase mb-2">
              2. لون جهازك / الخلفية للمعاينة
            </label>
            <div className="flex flex-wrap gap-2.5">
              {SURFACE_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.name}
                  onClick={() => setSurfaceColor(c.hex)}
                  style={{ backgroundColor: c.hex }}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    surfaceColor === c.hex
                      ? 'scale-125 border-[#F26430] ring-2 ring-[#F26430]/30'
                      : 'border-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 3. تبويبات إضافة العناصر */}
          <div>
            <label className="block text-xs font-black text-[#5A82A6] uppercase mb-2">
              3. ضيف صورك أو نصوصك للتصميم
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-2xl mb-4">
              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'gallery' ? 'bg-white text-[#2B1B3D] shadow-sm' : 'text-slate-500'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#F26430]" /> من عندنا
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'upload' ? 'bg-white text-[#2B1B3D] shadow-sm' : 'text-slate-500'
                }`}
              >
                <Upload className="w-3.5 h-3.5 text-[#5A82A6]" /> صورتك / نت
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('text')}
                className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'text' ? 'bg-white text-[#2B1B3D] shadow-sm' : 'text-slate-500'
                }`}
              >
                <Type className="w-3.5 h-3.5 text-[#F26430]" /> اكتب نص
              </button>
            </div>

            {activeTab === 'gallery' && (
              <div className="grid grid-cols-3 gap-2.5 max-h-60 overflow-y-auto p-2 bg-slate-50 rounded-2xl border">
                {availableStickers.map((st) => (
                  <motion.button
                    key={st.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      addElement({ kind: 'image', content: st.image_url, label: st.name })
                    }
                    className="bg-white p-2 rounded-xl border hover:border-[#F26430] flex flex-col items-center shadow-sm"
                  >
                    <img
                      src={st.image_url}
                      alt={st.name}
                      className="w-14 h-14 object-cover rounded-lg"
                    />
                    <span className="text-[10px] font-bold text-slate-700 truncate w-full text-center mt-1">
                      {st.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            )}

            {activeTab === 'upload' && (
              <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border">
                <div>
                  <span className="text-xs font-extrabold text-[#2B1B3D] block mb-1.5">
                    ارفع صورة من موبايلك أو جهازك:
                  </span>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#5A82A6]/50 rounded-2xl p-4 bg-white cursor-pointer hover:border-[#F26430] transition-colors">
                    <Upload className="w-6 h-6 text-[#F26430] mb-1" />
                    <span className="text-xs font-bold text-slate-600">اضغط لاختيار صورة</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocalFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <form onSubmit={handleAddWebUrl} className="space-y-2">
                  <span className="text-xs font-extrabold text-[#2B1B3D] flex items-center gap-1">
                    <Link2 className="w-3.5 h-3.5 text-[#5A82A6]" /> أو حط رابط صورة من الإنترنت:
                  </span>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="https://..."
                      value={webImageUrl}
                      onChange={(e) => setWebImageUrl(e.target.value)}
                      className="flex-1 bg-white border rounded-xl px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#2B1B3D] text-white text-xs font-black"
                    >
                      إضافة
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'text' && (
              <form onSubmit={handleAddText} className="space-y-3 bg-slate-50 p-4 rounded-2xl border">
                <input
                  type="text"
                  placeholder="اكتب اسمك أو جملتك المفضلة..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full bg-white border rounded-xl px-3 py-2.5 text-sm font-bold"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">لون الخط:</span>
                  <div className="flex gap-1.5">
                    {TEXT_COLORS.map((clr) => (
                      <button
                        key={clr}
                        type="button"
                        onClick={() => setTextColor(clr)}
                        style={{ backgroundColor: clr }}
                        className={`w-6 h-6 rounded-full border ${
                          textColor === clr ? 'ring-2 ring-[#F26430] scale-110' : 'border-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={textWithBadge}
                    onChange={(e) => setTextWithBadge(e.target.checked)}
                    className="accent-[#F26430]"
                  />
                  إضافة خلفية استيكر خلف النص
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#F26430] text-white font-black text-xs"
                >
                  إضافة النص للتصميم
                </button>
              </form>
            )}
          </div>
        </div>

        {/* شاشة المحاكاة التفاعلية (يسار) */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-5">
          {/* شريط التحكم في العنصر المحدد */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#2B1B3D] text-white px-5 py-2.5 rounded-full shadow-lg">
            <span className="text-xs font-bold text-white/80 ml-2">تحكم في العنصر:</span>
            <button
              type="button"
              disabled={!activeObj}
              onClick={() => activeObj && updateActive({ scale: Math.min(2.6, activeObj.scale + 0.15) })}
              className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-35"
              title="تكبير"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!activeObj}
              onClick={() => activeObj && updateActive({ scale: Math.max(0.4, activeObj.scale - 0.15) })}
              className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-35"
              title="تصغير"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!activeObj}
              onClick={() => activeObj && updateActive({ rotation: (activeObj.rotation + 15) % 360 })}
              className="p-1.5 hover:bg-white/15 rounded-full disabled:opacity-35"
              title="تدوير"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!activeObj}
              onClick={removeActive}
              className="p-1.5 hover:bg-red-500 rounded-full disabled:opacity-35 text-red-300"
              title="حذف"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* مساحة المعاينة (Canvas) */}
          <div className="w-full bg-gradient-to-br from-slate-200/70 via-white to-[#5A82A6]/15 p-6 md:p-10 rounded-[2.5rem] border border-[#5A82A6]/20 shadow-inner flex items-center justify-center">
            <div
              ref={canvasRef}
              onClick={() => setActiveUid(null)}
              style={{
                backgroundColor: surfaceColor,
                aspectRatio: `${surface.aspect} / 1`,
              }}
              className="relative w-full max-w-xl rounded-3xl shadow-2xl border-[6px] border-slate-800/80 overflow-hidden transition-all duration-300 flex items-center justify-center"
            >
              {/* لمعة واقعية */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/20 pointer-events-none" />

              {surface.id === 'keyboard' && (
                <div
                  className="absolute inset-4 opacity-20 pointer-events-none grid grid-cols-12 gap-1.5"
                  aria-hidden="true"
                >
                  {Array.from({ length: 48 }).map((_, idx) => (
                    <div key={idx} className="border border-white/60 rounded-md" />
                  ))}
                </div>
              )}

              <span className="absolute bottom-3 left-4 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-black/55 text-white pointer-events-none">
                {surface.name} • {widthCm}×{heightCm} cm
              </span>

              {elements.length === 0 && (
                <div className="text-center text-slate-400 pointer-events-none px-6">
                  <Layers className="w-11 h-11 mx-auto mb-2 opacity-60" />
                  <p className="text-sm font-black">مساحة التصميم جاهزة!</p>
                  <p className="text-xs mt-1">اختار صورة أو ارفع صورتك أو اكتب نص وحركه بحرية هنا</p>
                </div>
              )}

              {elements.map((el) => (
                <motion.div
                  key={el.uid}
                  drag
                  dragMomentum={false}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveUid(el.uid);
                  }}
                  style={{
                    left: el.x,
                    top: el.y,
                    scale: el.scale,
                    rotate: el.rotation,
                  }}
                  className={`absolute cursor-grab active:cursor-grabbing select-none p-1.5 rounded-xl ${
                    activeUid === el.uid ? 'ring-2 ring-[#F26430] bg-white/10' : ''
                  }`}
                >
                  {el.kind === 'image' ? (
                    <img
                      src={el.content}
                      alt={el.label}
                      draggable={false}
                      className="w-24 h-24 object-cover rounded-xl shadow-lg pointer-events-none"
                    />
                  ) : (
                    <span
                      style={{ color: el.color, backgroundColor: el.bgColor }}
                      className="px-3.5 py-1.5 rounded-xl font-black text-base whitespace-nowrap shadow-md block pointer-events-none"
                    >
                      {el.content}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* زرار الانتقال لصفحة الدفع وتأكيد الطلب */}
          <div className="w-full max-w-xl flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-3xl shadow-lg border border-[#F26430]/25">
            <div className="text-center sm:text-right">
              <p className="font-black text-sm text-[#2B1B3D]">خلصت تصميمك وعجبك الشكل؟</p>
              <p className="text-xs text-slate-500">تنفيذ أي شكل حسب الطلب بدون أي رسوم إضافية</p>
            </div>
            <button
              type="button"
              onClick={handleProceedToCheckout}
              disabled={preparingCheckout}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F26430] hover:bg-[#d95322] text-white font-black text-sm shadow-lg transition-all"
            >
              {preparingCheckout ? 'جاري تجهيز التصميم...' : 'تأكيد التصميم وإتمام الطلب'}
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
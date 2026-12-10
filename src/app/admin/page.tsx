// 'use client';

// import React, { useEffect, useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { Lock, PackageCheck, PlusCircle, Star, Trash2, ArrowRight, Film, Image as ImageIcon } from 'lucide-react';

// const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'sticker123';

// type Order = {
//   id: number;
//   customer_name: string;
//   customer_phone: string;
//   governorate: string;
//   customer_address: string;
//   status: string;
//   laptop_size: string;
//   material_type: string;
//   total_price: number;
//   design_preview_url?: string;
// };

// type Sticker = {
//   id: number;
//   image_url: string;
//   name: string;
// };

// type Review = {
//   id: number;
//   image_url: string;
//   customer_name: string;
//   media_type: 'image' | 'video';
// };

// export default function AdminDashboard() {
//   const [authorized, setAuthorized] = useState(false);
//   const [passInput, setPassInput] = useState('');

//   const [orders, setOrders] = useState<Order[]>([]);
//   const [stickers, setStickers] = useState<Sticker[]>([]);
//   const [reviews, setReviews] = useState<Review[]>([]);

//   const [stName, setStName] = useState('');
//   const [stCategory, setStCategory] = useState('piece');
//   const [stPrice, setStPrice] = useState('150');
//   const [stFile, setStFile] = useState<File | null>(null);

//   const [revName, setRevName] = useState('');
//   const [revComment, setRevComment] = useState('');
//   const [revMediaType, setRevMediaType] = useState<'image' | 'video'>('image');
//   const [revFile, setRevFile] = useState<File | null>(null);

//   const [loadingAction, setLoadingAction] = useState(false);

//   const loadAll = async () => {
//     const [oRes, pRes] = await Promise.all([fetch('/api/orders'), fetch('/api/products')]);
//     const oData = await oRes.json();
//     const pData = await pRes.json();
//     if (Array.isArray(oData.orders)) setOrders(oData.orders);
//     if (Array.isArray(pData.stickers)) setStickers(pData.stickers);
//     if (Array.isArray(pData.reviews)) setReviews(pData.reviews);
//   };

//   useEffect(() => {
//     if (authorized) {
//       void Promise.resolve().then(loadAll);
//     }
//   }, [authorized]);

//   const fileToBase64 = (file: File): Promise<string> =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onload = () => resolve(String(reader.result));
//       reader.onerror = reject;
//       reader.readAsDataURL(file);
//     });

//   const handleAddSticker = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!stName || !stFile) return;
//     setLoadingAction(true);
//     try {
//       const b64 = await fileToBase64(stFile);
//       const up = await fetch('/api/upload', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ image: b64, folder: 'sticker-art/catalog' }),
//       });
//       const { url } = await up.json();

//       await fetch('/api/products', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           type: 'sticker',
//           name: stName,
//           category: stCategory,
//           price: Number(stPrice),
//           image_url: url,
//         }),
//       });

//       setStName('');
//       setStFile(null);
//       await loadAll();
//     } finally {
//       setLoadingAction(false);
//     }
//   };

//   const handleAddReview = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!revName || !revComment || !revFile) return;
//     setLoadingAction(true);
//     try {
//       const b64 = await fileToBase64(revFile);
//       const up = await fetch('/api/upload', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ image: b64, folder: 'sticker-art/reviews' }),
//       });
//       const { url } = await up.json();

//       await fetch('/api/products', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           type: 'review',
//           customer_name: revName,
//           comment: revComment,
//           image_url: url,
//           media_type: revMediaType,
//         }),
//       });

//       setRevName('');
//       setRevComment('');
//       setRevFile(null);
//       await loadAll();
//     } finally {
//       setLoadingAction(false);
//     }
//   };

//   const updateOrderStatus = async (id: number, status: string) => {
//     await fetch('/api/orders', {
//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ id, status }),
//     });
//     await loadAll();
//   };

//   const deleteItem = async (id: number, table: 'stickers' | 'reviews') => {
//     await fetch(`/api/products?id=${id}&table=${table}`, { method: 'DELETE' });
//     await loadAll();
//   };

//   if (!authorized) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             if (passInput === ADMIN_PASS) setAuthorized(true);
//           }}
//           className="bg-white p-8 rounded-3xl shadow-xl border max-w-sm w-full space-y-4 text-center"
//         >
//           <Lock className="w-10 h-10 text-[#F26430] mx-auto" />
//           <h1 className="font-black text-xl text-[#2B1B3D]">دخول الداش بورد</h1>
//           <input
//             type="password"
//             placeholder="كلمة المرور"
//             value={passInput}
//             onChange={(e) => setPassInput(e.target.value)}
//             className="w-full border rounded-xl p-2.5 text-sm text-center"
//           />
//           <button className="w-full py-2.5 rounded-xl bg-[#2B1B3D] text-white font-bold text-sm">
//             دخول
//           </button>
//         </form>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-12">
//       <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-3xl shadow border">
//         <div>
//           <h1 className="text-2xl font-black text-[#2B1B3D]">داش بورد إدارة الطلبات والمنتجات والريفيوهات</h1>
//           <p className="text-xs text-slate-500">محفوظة على Neon و Cloudinary (صور وفيديوهات)</p>
//         </div>
//         <div className="flex items-center gap-2">
//           <Link
//             href="/reviews"
//             className="px-4 py-2 rounded-xl bg-[#F26430] text-white text-xs font-bold"
//           >
//             صفحة الريفيوهات
//           </Link>
//           <Link
//             href="/"
//             className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5A82A6] text-white text-xs font-bold"
//           >
//             <ArrowRight className="w-4 h-4" /> الموقع الرئيسي
//           </Link>
//         </div>
//       </div>

//       <section className="space-y-4">
//         <h2 className="text-xl font-black text-[#2B1B3D] flex items-center gap-2">
//           <PackageCheck className="w-6 h-6 text-[#F26430]" /> الطلبات ({orders.length})
//         </h2>
//         <div className="grid md:grid-cols-2 gap-6">
//           {orders.map((ord) => (
//             <div key={ord.id} className="bg-white rounded-3xl p-5 shadow border space-y-3">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <p className="font-black text-[#2B1B3D]">
//                     #{ord.id} — {ord.customer_name}
//                   </p>
//                   <p className="text-xs text-slate-600 font-semibold">
//                     {ord.customer_phone} • {ord.governorate}
//                   </p>
//                   <p className="text-xs text-slate-500 mt-0.5">{ord.customer_address}</p>
//                 </div>
//                 <select
//                   value={ord.status}
//                   onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
//                   className="border rounded-xl px-2.5 py-1 text-xs font-bold bg-slate-50"
//                 >
//                   <option value="pending">قيد المراجعة</option>
//                   <option value="printing">جاري الطباعة</option>
//                   <option value="shipped">تم الشحن</option>
//                 </select>
//               </div>

//               <div className="text-xs bg-slate-50 p-3 rounded-2xl flex flex-wrap gap-3 font-bold">
//                 <span>المقاس: {ord.laptop_size}</span>
//                 <span>الماتريال: {ord.material_type}</span>
//                 <span className="text-[#F26430]">الإجمالي: {ord.total_price} ج</span>
//               </div>

//               {ord.design_preview_url && (
//                 <div>
//                   <span className="text-[11px] font-bold text-slate-500 block mb-1">صورة التصميم:</span>
//                   <Image
//                     src={ord.design_preview_url}
//                     alt={`Design ${ord.id}`}
//                     width={800}
//                     height={600}
//                     unoptimized
//                     className="w-full h-48 object-contain rounded-2xl border bg-slate-900"
//                   />
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="grid md:grid-cols-2 gap-8">
//         <form onSubmit={handleAddSticker} className="bg-white rounded-3xl p-6 shadow border space-y-4">
//           <h3 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
//             <PlusCircle className="w-5 h-5 text-[#F26430]" /> إضافة شكل / استيكر جديد
//           </h3>
//           <input
//             required
//             type="text"
//             placeholder="اسم الاستيكر أو الشكل"
//             value={stName}
//             onChange={(e) => setStName(e.target.value)}
//             className="w-full border rounded-xl p-2.5 text-sm"
//           />
//           <div className="grid grid-cols-2 gap-3">
//             <select
//               value={stCategory}
//               onChange={(e) => setStCategory(e.target.value)}
//               className="border rounded-xl p-2.5 text-sm"
//             >
//               <option value="piece">استيكر قطع 5×5</option>
//               <option value="skin">إسكن ضهر</option>
//               <option value="keyboard">إسكن كيبورد</option>
//               <option value="school">استيكرات مدارس</option>
//             </select>
//             <input
//               type="number"
//               value={stPrice}
//               onChange={(e) => setStPrice(e.target.value)}
//               className="border rounded-xl p-2.5 text-sm"
//             />
//           </div>
//           <input
//             required
//             type="file"
//             accept="image/*"
//             onChange={(e) => setStFile(e.target.files?.[0] || null)}
//             className="w-full text-xs"
//           />
//           <button
//             disabled={loadingAction}
//             className="w-full py-2.5 rounded-xl bg-[#F26430] text-white font-black text-sm"
//           >
//             {loadingAction ? 'جاري الرفع...' : 'إضافة'}
//           </button>

//           <div className="grid grid-cols-4 gap-2 pt-2">
//             {stickers.map((s) => (
//               <div key={s.id} className="relative border rounded-xl p-1.5 text-center">
//                 <Image
//                   src={s.image_url}
//                   alt={s.name}
//                   width={48}
//                   height={48}
//                   unoptimized
//                   className="w-12 h-12 object-cover rounded mx-auto"
//                 />
//                 <p className="text-[10px] truncate mt-1">{s.name}</p>
//                 <button
//                   type="button"
//                   onClick={() => deleteItem(s.id, 'stickers')}
//                   className="text-red-500 mt-1"
//                 >
//                   <Trash2 className="w-3.5 h-3.5 mx-auto" />
//                 </button>
//               </div>
//             ))}
//           </div>
//         </form>

//         <form onSubmit={handleAddReview} className="bg-white rounded-3xl p-6 shadow border space-y-4">
//           <h3 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
//             <Star className="w-5 h-5 text-[#5A82A6]" /> إضافة ريفيو (صورة أو فيديو)
//           </h3>

//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={() => {
//                 setRevMediaType('image');
//                 setRevFile(null);
//               }}
//               className={`flex-1 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border ${
//                 revMediaType === 'image' ? 'bg-[#2B1B3D] text-white border-[#2B1B3D]' : 'bg-slate-50 text-slate-700'
//               }`}
//             >
//               <ImageIcon className="w-4 h-4" /> صورة
//             </button>
//             <button
//               type="button"
//               onClick={() => {
//                 setRevMediaType('video');
//                 setRevFile(null);
//               }}
//               className={`flex-1 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border ${
//                 revMediaType === 'video' ? 'bg-[#F26430] text-white border-[#F26430]' : 'bg-slate-50 text-slate-700'
//               }`}
//             >
//               <Film className="w-4 h-4" /> فيديو
//             </button>
//           </div>

//           <input
//             required
//             type="text"
//             placeholder="العنوان أو اسم العميل"
//             value={revName}
//             onChange={(e) => setRevName(e.target.value)}
//             className="w-full border rounded-xl p-2.5 text-sm"
//           />
//           <textarea
//             required
//             rows={2}
//             placeholder="نص الريفيو أو الوصف"
//             value={revComment}
//             onChange={(e) => setRevComment(e.target.value)}
//             className="w-full border rounded-xl p-2.5 text-sm"
//           />
//           <input
//             required
//             type="file"
//             accept={revMediaType === 'video' ? 'video/*' : 'image/*'}
//             onChange={(e) => setRevFile(e.target.files?.[0] || null)}
//             className="w-full text-xs"
//           />
//           <button
//             disabled={loadingAction}
//             className="w-full py-2.5 rounded-xl bg-[#5A82A6] text-white font-black text-sm"
//           >
//             {loadingAction ? 'جاري الرفع...' : revMediaType === 'video' ? 'نشر الريفيو بالفيديو' : 'نشر الريفيو بالصورة'}
//           </button>

//           <div className="space-y-2 pt-2">
//             {reviews.map((r) => (
//               <div key={r.id} className="flex items-center justify-between border rounded-xl p-2 text-xs">
//                 <div className="flex items-center gap-2">
//                   {r.media_type === 'video' ? (
//                     <video src={r.image_url} className="w-12 h-10 rounded object-cover bg-black" muted />
//                   ) : (
//                     <Image
//                       src={r.image_url}
//                       alt={r.customer_name}
//                       width={40}
//                       height={40}
//                       unoptimized
//                       className="w-10 h-10 rounded object-cover"
//                     />
//                   )}
//                   <span className="font-bold">
//                     {r.customer_name} {r.media_type === 'video' ? '(فيديو)' : ''}
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => deleteItem(r.id, 'reviews')}
//                   className="text-red-500 p-1"
//                 >
//                   <Trash2 className="w-4 h-4" />
//                 </button>
//               </div>
//             ))}
//           </div>
//         </form>
//       </section>
//     </div>
//   );
// }

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  PackageCheck,
  PlusCircle,
  Star,
  Trash2,
  ArrowRight,
  Film,
  Image as ImageIcon,
  Pencil,
  X,
  Check,
  Search,
  RefreshCw,
} from 'lucide-react';

const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'sticker123';

interface StickerRecord {
  id: number;
  name: string;
  category: string;
  price: number;
  image_url: string;
}

interface ReviewRecord {
  id: number;
  customer_name: string;
  comment: string;
  image_url: string;
  media_type?: 'image' | 'video';
}

export default function AdminDashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [passInput, setPassInput] = useState('');

  const [orders, setOrders] = useState<any[]>([]);
  const [stickers, setStickers] = useState<StickerRecord[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // نموذج إضافة / تعديل منتج
  const [editingStickerId, setEditingStickerId] = useState<number | null>(null);
  const [stName, setStName] = useState('');
  const [stCategory, setStCategory] = useState('piece');
  const [stPrice, setStPrice] = useState('150');
  const [stImageUrl, setStImageUrl] = useState('');
  const [stFile, setStFile] = useState<File | null>(null);

  // نموذج إضافة / تعديل ريفيو (اسم العميل اختياري تماماً)
  const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
  const [revName, setRevName] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revMediaType, setRevMediaType] = useState<'image' | 'video'>('image');
  const [revImageUrl, setRevImageUrl] = useState('');
  const [revFile, setRevFile] = useState<File | null>(null);

  const [loadingAction, setLoadingAction] = useState(false);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const loadAll = async () => {
    const [oRes, pRes] = await Promise.all([fetch('/api/orders'), fetch('/api/products')]);
    const oData = await oRes.json();
    const pData = await pRes.json();
    if (Array.isArray(oData.orders)) setOrders(oData.orders);
    if (Array.isArray(pData.stickers)) setStickers(pData.stickers);
    if (Array.isArray(pData.reviews)) setReviews(pData.reviews);
  };

  useEffect(() => {
    if (authorized) loadAll();
  }, [authorized]);

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const uploadMediaFile = async (file: File, folder: string): Promise<string> => {
    const b64 = await fileToBase64(file);
    const up = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: b64, folder }),
    });
    const data = await up.json();
    if (!up.ok || !data.url) {
      throw new Error(data.error || 'فشل رفع الملف');
    }
    return data.url;
  };

  const resetStickerForm = () => {
    setEditingStickerId(null);
    setStName('');
    setStCategory('piece');
    setStPrice('150');
    setStImageUrl('');
    setStFile(null);
  };

  const startEditSticker = (st: StickerRecord) => {
    setEditingStickerId(st.id);
    setStName(st.name);
    setStCategory(st.category || 'piece');
    setStPrice(String(st.price ?? 0));
    setStImageUrl(st.image_url);
    setStFile(null);
  };

  const handleSaveSticker = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stName.trim()) return;
    if (!editingStickerId && !stFile && !stImageUrl.trim()) return;

    setLoadingAction(true);
    try {
      let finalUrl = stImageUrl.trim();
      if (stFile) {
        finalUrl = await uploadMediaFile(stFile, 'sticker-art/catalog');
      }

      if (editingStickerId) {
        const res = await fetch('/api/products', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingStickerId,
            table: 'stickers',
            name: stName.trim(),
            category: stCategory,
            price: Number(stPrice),
            image_url: finalUrl,
          }),
        });
        if (res.ok) {
          notify('تم تعديل المنتج بنجاح');
          resetStickerForm();
          await loadAll();
        }
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'sticker',
            name: stName.trim(),
            category: stCategory,
            price: Number(stPrice),
            image_url: finalUrl,
          }),
        });
        if (res.ok) {
          notify('تمت إضافة المنتج بنجاح');
          resetStickerForm();
          await loadAll();
        }
      }
    } catch (err: any) {
      notify(err.message || 'حدث خطأ أثناء الحفظ');
    } finally {
      setLoadingAction(false);
    }
  };

  const resetReviewForm = () => {
    setEditingReviewId(null);
    setRevName('');
    setRevComment('');
    setRevMediaType('image');
    setRevImageUrl('');
    setRevFile(null);
  };

  const startEditReview = (rev: ReviewRecord) => {
    setEditingReviewId(rev.id);
    setRevName(rev.customer_name === 'عميل Sticker Art' ? '' : rev.customer_name);
    setRevComment(rev.comment);
    setRevMediaType(rev.media_type === 'video' ? 'video' : 'image');
    setRevImageUrl(rev.image_url);
    setRevFile(null);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReviewId && !revFile && !revImageUrl.trim()) return;

    setLoadingAction(true);
    try {
      let finalUrl = revImageUrl.trim();
      if (revFile) {
        finalUrl = await uploadMediaFile(revFile, 'sticker-art/reviews');
      }

      if (editingReviewId) {
        const res = await fetch('/api/products', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingReviewId,
            table: 'reviews',
            customer_name: revName.trim() || 'عميل Sticker Art',
            comment: revComment.trim() || 'تجربة ممتازة مع Sticker Art',
            image_url: finalUrl,
            media_type: revMediaType,
          }),
        });
        if (res.ok) {
          notify('تم تعديل الريفيو بنجاح');
          resetReviewForm();
          await loadAll();
        }
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'review',
            customer_name: revName.trim() || 'عميل Sticker Art',
            comment: revComment.trim() || 'تجربة ممتازة مع Sticker Art',
            image_url: finalUrl,
            media_type: revMediaType,
          }),
        });
        if (res.ok) {
          notify('تم نشر الريفيو بنجاح');
          resetReviewForm();
          await loadAll();
        }
      }
    } catch (err: any) {
      notify(err.message || 'حدث خطأ أثناء الحفظ');
    } finally {
      setLoadingAction(false);
    }
  };

  const updateOrderStatus = async (id: number, status: string) => {
    await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    notify('تم تحديث حالة الطلب');
    await loadAll();
  };

  const deleteOrder = async (id: number) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الطلب نهائياً؟')) return;
    await fetch(`/api/orders?id=${id}`, { method: 'DELETE' });
    notify('تم حذف الطلب');
    await loadAll();
  };

  const deleteItem = async (id: number, table: 'stickers' | 'reviews') => {
    if (!window.confirm('هل أنت متأكد من الحذف النهائي؟')) return;
    await fetch(`/api/products?id=${id}&table=${table}`, { method: 'DELETE' });
    if (table === 'stickers' && editingStickerId === id) resetStickerForm();
    if (table === 'reviews' && editingReviewId === id) resetReviewForm();
    notify('تم الحذف بنجاح');
    await loadAll();
  };

  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (passInput === ADMIN_PASS) setAuthorized(true);
          }}
          className="bg-white p-8 rounded-3xl shadow-xl border max-w-sm w-full space-y-4 text-center"
        >
          <Lock className="w-10 h-10 text-[#F26430] mx-auto" />
          <h1 className="font-black text-xl text-[#2B1B3D]">دخول لوحة التحكم</h1>
          <input
            type="password"
            placeholder="كلمة المرور"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            className="w-full border rounded-xl p-2.5 text-sm text-center"
          />
          <button className="w-full py-2.5 rounded-xl bg-[#2B1B3D] text-white font-bold text-sm">
            دخول
          </button>
        </form>
      </div>
    );
  }

  const filteredStickers = stickers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-12">
      {toastMsg && (
        <div className="fixed bottom-5 left-5 z-50 bg-[#2B1B3D] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#F26430] text-xs font-black flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" /> {toastMsg}
        </div>
      )}

      {/* الهيدر العلوي */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-3xl shadow border">
        <div>
          <h1 className="text-2xl font-black text-[#2B1B3D]">لوحة التحكم الكاملة — Sticker Art</h1>
          <p className="text-xs text-slate-500">
            إضافة وتعديل وحذف المنتجات والريفيوهات وإدارة الطلبات مباشرة على Neon و Cloudinary
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#2B1B3D] text-xs font-bold"
          >
            <RefreshCw className="w-3.5 h-3.5" /> تحديث البيانات
          </button>
          <Link
            href="/reviews"
            className="px-4 py-2 rounded-xl bg-[#F26430] text-white text-xs font-bold"
          >
            آراء عملائنا
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5A82A6] text-white text-xs font-bold"
          >
            <ArrowRight className="w-4 h-4" /> الموقع الرئيسي
          </Link>
        </div>
      </div>

      {/* قسم الطلبات */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-[#2B1B3D] flex items-center gap-2">
          <PackageCheck className="w-6 h-6 text-[#F26430]" /> الطلبات الواردة ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center text-xs font-bold text-slate-500 border">
            لا توجد طلبات مسجلة حالياً.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {orders.map((ord) => (
              <div key={ord.id} className="bg-white rounded-3xl p-5 shadow border space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="font-black text-[#2B1B3D]">
                      #{ord.id} — {ord.customer_name}
                    </p>
                    <p className="text-xs text-slate-600 font-semibold">
                      {ord.customer_phone} • {ord.governorate}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{ord.customer_address}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                      className="border rounded-xl px-2.5 py-1 text-xs font-bold bg-slate-50"
                    >
                      <option value="pending">قيد المراجعة</option>
                      <option value="printing">جاري الطباعة</option>
                      <option value="shipped">تم الشحن</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteOrder(ord.id)}
                      title="حذف الطلب"
                      className="p-1.5 rounded-xl text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-xs bg-slate-50 p-3 rounded-2xl flex flex-wrap gap-3 font-bold">
                  <span>المقاس: {ord.laptop_size}</span>
                  <span>الباقة/الماتريال: {ord.material_type}</span>
                  <span className="text-[#F26430]">الإجمالي: {ord.total_price} ج</span>
                </div>

                {ord.design_preview_url && (
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 block mb-1">صورة التصميم:</span>
                    <img
                      src={ord.design_preview_url}
                      alt={`Design ${ord.id}`}
                      className="w-full h-48 object-contain rounded-2xl border bg-slate-900"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* قسم المنتجات والريفيوهات */}
      <section className="grid lg:grid-cols-2 gap-8 items-start">
        {/* إضافة / تعديل / حذف المنتجات */}
        <div className="bg-white rounded-3xl p-6 shadow border space-y-5">
          <form onSubmit={handleSaveSticker} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
                {editingStickerId ? (
                  <>
                    <Pencil className="w-5 h-5 text-[#F26430]" /> تعديل منتج #{editingStickerId}
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-5 h-5 text-[#F26430]" /> إضافة منتج / استيكر جديد
                  </>
                )}
              </h3>
              {editingStickerId && (
                <button
                  type="button"
                  onClick={resetStickerForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-500"
                >
                  <X className="w-4 h-4" /> إلغاء التعديل
                </button>
              )}
            </div>

            <input
              required
              type="text"
              placeholder="اسم الاستيكر أو الشكل (مثال: ضهر لابتوب أنمي)"
              value={stName}
              onChange={(e) => setStName(e.target.value)}
              className="w-full border rounded-xl p-2.5 text-sm font-semibold"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={stCategory}
                onChange={(e) => setStCategory(e.target.value)}
                className="border rounded-xl p-2.5 text-sm font-semibold"
              >
                <option value="piece">استيكر قطع 5×5</option>
                <option value="skin">إسكن ضهر</option>
                <option value="keyboard">إسكن كيبورد</option>
                <option value="school">استيكرات مدارس</option>
              </select>
              <input
                type="number"
                placeholder="السعر (جنيه)"
                value={stPrice}
                onChange={(e) => setStPrice(e.target.value)}
                className="border rounded-xl p-2.5 text-sm font-semibold"
              />
            </div>

            <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border">
              <label className="block text-xs font-bold text-slate-600">
                {editingStickerId
                  ? 'تغيير الصورة (اختياري — اتركه فارغاً للإبقاء على الصورة الحالية):'
                  : 'رفع صورة المنتج:'}
              </label>
              <input
                required={!editingStickerId && !stImageUrl}
                type="file"
                accept="image/*"
                onChange={(e) => setStFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
              {editingStickerId && stImageUrl && !stFile && (
                <div className="flex items-center gap-2 pt-1">
                  <img src={stImageUrl} alt="الحالية" className="w-10 h-10 rounded-lg object-cover border" />
                  <span className="text-[11px] text-slate-500 font-semibold">الصورة الحالية مفعّلة</span>
                </div>
              )}
            </div>

            <button
              disabled={loadingAction}
              className="w-full py-2.5 rounded-xl bg-[#F26430] hover:bg-[#d95322] text-white font-black text-sm transition-colors"
            >
              {loadingAction
                ? 'جاري الحفظ...'
                : editingStickerId
                ? 'حفظ التعديلات على المنتج'
                : 'إضافة المنتج'}
            </button>
          </form>

          {/* قائمة المنتجات للبحث والتعديل والحذف */}
          <div className="border-t pt-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute top-3 right-3" />
              <input
                type="text"
                placeholder={`ابحث في المنتجات (${stickers.length})...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border rounded-xl pr-9 pl-3 py-2 text-xs font-semibold"
              />
            </div>

            <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
              {filteredStickers.map((s) => (
                <div
                  key={s.id}
                  className={`flex items-center justify-between gap-2 border rounded-2xl p-2.5 text-xs ${
                    editingStickerId === s.id ? 'border-[#F26430] bg-[#F26430]/5' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={s.image_url}
                      alt={s.name}
                      className="w-12 h-12 rounded-xl object-cover border shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-black text-[#2B1B3D] truncate">{s.name}</p>
                      <p className="text-[11px] font-bold text-[#F26430]">
                        {s.price} جنيه • <span className="text-slate-500">{s.category}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditSticker(s)}
                      title="تعديل المنتج"
                      className="p-2 rounded-xl bg-slate-100 hover:bg-[#5A82A6] hover:text-white text-[#2B1B3D] transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(s.id, 'stickers')}
                      title="حذف المنتج"
                      className="p-2 rounded-xl bg-red-50 hover:bg-red-500 hover:text-white text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* إضافة / تعديل / حذف الريفيوهات (اسم العميل اختياري) */}
        <div className="bg-white rounded-3xl p-6 shadow border space-y-5">
          <form onSubmit={handleSaveReview} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg text-[#2B1B3D] flex items-center gap-2">
                <Star className="w-5 h-5 text-[#5A82A6]" />{' '}
                {editingReviewId ? `تعديل ريفيو #${editingReviewId}` : 'إضافة ريفيو (صورة أو فيديو)'}
              </h3>
              {editingReviewId && (
                <button
                  type="button"
                  onClick={resetReviewForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-500"
                >
                  <X className="w-4 h-4" /> إلغاء التعديل
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setRevMediaType('image');
                  setRevFile(null);
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border ${
                  revMediaType === 'image'
                    ? 'bg-[#2B1B3D] text-white border-[#2B1B3D]'
                    : 'bg-slate-50 text-slate-700'
                }`}
              >
                <ImageIcon className="w-4 h-4" /> صورة
              </button>
              <button
                type="button"
                onClick={() => {
                  setRevMediaType('video');
                  setRevFile(null);
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border ${
                  revMediaType === 'video'
                    ? 'bg-[#F26430] text-white border-[#F26430]'
                    : 'bg-slate-50 text-slate-700'
                }`}
              >
                <Film className="w-4 h-4" /> فيديو
              </button>
            </div>

            <div>
              <input
                type="text"
                placeholder="اسم العميل أو العنوان (اختياري — يمكنك تركه فارغاً)"
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                className="w-full border rounded-xl p-2.5 text-sm font-semibold"
              />
              <span className="text-[11px] text-slate-400 font-semibold mt-1 block">
                مش لازم تكتب اسم العميل؛ لو سبته فاضي هيتسجل تلقائياً باسم «عميل Sticker Art».
              </span>
            </div>

            <textarea
              rows={2}
              placeholder="تعليق أو وصف الريفيو (اختياري)"
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              className="w-full border rounded-xl p-2.5 text-sm font-semibold"
            />

            <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border">
              <label className="block text-xs font-bold text-slate-600">
                {revMediaType === 'video' ? 'ملف الفيديو:' : 'ملف الصورة:'}
              </label>
              <input
                required={!editingReviewId && !revImageUrl}
                type="file"
                accept={revMediaType === 'video' ? 'video/*' : 'image/*'}
                onChange={(e) => setRevFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
            </div>

            <button
              disabled={loadingAction}
              className="w-full py-2.5 rounded-xl bg-[#5A82A6] hover:bg-[#476b8b] text-white font-black text-sm transition-colors"
            >
              {loadingAction
                ? 'جاري الرفع والحفظ...'
                : editingReviewId
                ? 'حفظ تعديلات الريفيو'
                : revMediaType === 'video'
                ? 'نشر الريفيو بالفيديو'
                : 'نشر الريفيو بالصورة'}
            </button>
          </form>

          <div className="border-t pt-4 max-h-96 overflow-y-auto space-y-2 pr-1">
            {reviews.map((r) => (
              <div
                key={r.id}
                className={`flex items-center justify-between gap-2 border rounded-2xl p-2.5 text-xs ${
                  editingReviewId === r.id ? 'border-[#5A82A6] bg-[#5A82A6]/5' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {r.media_type === 'video' ? (
                    <video
                      src={r.image_url}
                      className="w-12 h-12 rounded-xl object-cover bg-black shrink-0"
                      muted
                    />
                  ) : (
                    <img
                      src={r.image_url}
                      alt={r.customer_name}
                      className="w-12 h-12 rounded-xl object-cover border shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-black text-[#2B1B3D] truncate">
                      {r.customer_name} {r.media_type === 'video' ? '(فيديو)' : ''}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{r.comment}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditReview(r)}
                    title="تعديل الريفيو"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-[#5A82A6] hover:text-white text-[#2B1B3D] transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteItem(r.id, 'reviews')}
                    title="حذف الريفيو"
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-500 hover:text-white text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
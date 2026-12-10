export interface OfferItem {
  id: string;
  title: string;
  badge: string;
  priceText: string;
  oldPriceText?: string;
  shippingBadge: string;
  shippingNote: string;
  details: string[];
  linkedImageUrl: string;
  isFeatured?: boolean;
}

export const STICKER_ART_IMAGES: {
  id: string;
  file: string;
  label: string;
  type: 'keyboard' | 'back-skin' | 'die-cut' | 'review' | 'brand';
  suggestedPrice: number;
}[] = [
  { id: 'img-01', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.46 PM (2).jpeg', label: 'إسكن ضهر لابتوب — فراشات نيون', type: 'back-skin', suggestedPrice: 170 },
  { id: 'img-02', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.46 PM (1).jpeg', label: 'إسكن كيبورد — فراشات بنفسجي', type: 'keyboard', suggestedPrice: 150 },
  { id: 'img-03', file: '/gallery/img-03.jpg', label: 'تجربة عميل — ضهر وكيبورد', type: 'review', suggestedPrice: 0 },
  { id: 'img-04', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.45 PM (1).jpeg', label: 'إسكن كيبورد واستيكرات — ستيتش', type: 'keyboard', suggestedPrice: 200 },
  { id: 'img-05', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.45 PM (2).jpeg', label: 'إسكن ضهر واستيكرات', type: 'back-skin', suggestedPrice: 170 },
  { id: 'img-06', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.45 PM.jpeg', label: 'إسكن كيبورد    ', type: 'keyboard', suggestedPrice: 200 },
  { id: 'img-07', file: '/gallery/img-07.jpg', label: 'تجربة عميل — تنسيق ضهر وكيبورد', type: 'review', suggestedPrice: 0 },
  { id: 'img-08', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.26 PM (3).jpeg', label: 'استيكر قطع — ستيتش', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-09', file: '/gallery/WhatsApp Image 2026-12-09 at 5.01.32 PM.jpeg', label: 'إسكن كيبورد واستيكرات   ', type: 'keyboard', suggestedPrice: 200 },
  { id: 'img-10', file: '/gallery/img-10.jpg', label: 'تجربة عميل — كيبورد أنمي', type: 'review', suggestedPrice: 0 },
  { id: 'img-11', file: '/logo.jpg', label: 'لوجو Sticker Art', type: 'brand', suggestedPrice: 0 },
  { id: 'img-12', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.27 PM (2).jpeg', label: 'شيت استيكرات — STUDY HARD', type: 'die-cut', suggestedPrice: 100 },
  { id: 'img-13', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.27 PM (4).jpeg', label: 'شيت استيكرات — ريال مدريد', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-14', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.27 PM (1).jpeg', label: 'شيت استيكرات — طب ومذاكرة', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-15', file: '/gallery/WhatsApp Image 2026-12-09 at 4.58.41 PM.jpeg', label: 'إسكن ضهر — رخام موف وذهبي', type: 'back-skin', suggestedPrice: 250 },
  { id: 'img-16', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.25 PM (2).jpeg', label: 'شيت استيكرات — توم وجيري ', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-17', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.27 PM.jpeg', label: 'شيت استيكرات — برمجة وكود', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-18', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.26 PM (2).jpeg', label: 'شيت استيكرات — كوميك', type: 'die-cut', suggestedPrice: 100 },
  { id: 'img-19', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.26 PM (4).jpeg', label: 'شيت استيكرات — برشلونة', type: 'die-cut', suggestedPrice: 150 },
  { id: 'img-20', file: '/gallery/WhatsApp Image 2026-12-09 at 4.11.27 PM (3).jpeg', label: 'شيت استيكرات — عميق', type: 'die-cut', suggestedPrice: 200 },
];

export const STICKER_ART_OFFERS: OfferItem[] = [
  {
    id: 'bundle-plastic',
    title: 'عرض الإسكن البلاستيك المتكامل',
    badge: 'الأكثر طلباً + عرض الشحن',
    priceText: '450 جنيه فقط',
    shippingBadge: 'شامل الشحن للقاهرة والجيزة',
    shippingNote: 'شامل الشحن للقاهرة والجيزة • ولشحن المحافظات 25 جنيه فقط',
    linkedImageUrl: '/gallery/Gemini_Generated_Image_c2s07zc2s07zc2s0.jpeg',
    isFeatured: true,
    details: [
      'إسكن كيبورد مصمم حسب الطلب',
      'إسكن ضهر ماتريل بلاستيك وتربروف',
      'بادة ماوس (Mouse Pad) بنفس التصميم',
      'شامل الشحن مجاناً للقاهرة والجيزة',
      'شحن أي محافظة بـ 25 جنيه فقط',
    ],
  },
  {
    id: 'bundle-full-leather',
    title: 'عرض الإسكن الكامل للابتوب (شفاف جلد)',
    badge: 'حماية 360 درجة',
    priceText: '500 جنيه',
    shippingBadge: 'لا يشمل الشحن',
    shippingNote: 'العرض لا يشمل مصاريف الشحن',
    linkedImageUrl: '/gallery/Gemini_Generated_Image_7d73cx7d73cx7d73.jpeg',
    isFeatured: true,
    details: [
      'يشمل الكيبورد + الضهر + الماوس باد + الأجزاء الأمامية',
      'مصنوع من ماتريل شفاف جلد عالي الجودة',
      'يبرز لون اللابتوب الأصلي مع حماية كاملة من الخدوش',
      'العرض لا يشمل الشحن',
    ],
  },
  {
    id: 'offer-keyboard',
    title: 'عروض إسكن الكيبورد',
    badge: 'خصم خاص',
    priceText: 'تبدأ من 150 جنيه',
    shippingBadge: 'حسب المحافظة',
    shippingNote: 'تُضاف مصاريف الشحن حسب العنوان',
    linkedImageUrl: '/gallery/Gemini_Generated_Image_bhdpcvbhdpcvbhdp.jpeg',
    details: [
      'ماتريل جاك: 150 جنيه بدلاً من 200 جنيه (عرض خاص)',
      'ماتريل الفينيل: 200 جنيه بدلاً من 250 جنيه (عرض خاص)',
      'ماتريل شفاف: 250 جنيه',
    ],
  },
  {
    id: 'offer-back-skin',
    title: 'إسكن الضهر للابتوب',
    badge: 'مقاسات مخصصة',
    priceText: 'تبدأ من 150 جنيه',
    shippingBadge: 'حسب المحافظة',
    shippingNote: 'تُضاف مصاريف الشحن حسب العنوان',
    linkedImageUrl: '/gallery/WhatsApp Image 2026-12-09 at 4.58.43 PM (1).jpeg',
    details: [
      'ماتريل جاك ورق فقط: 150 جنيه',
      'ماتريل بلاستيك وتربروف (مقاوم للماء): 170 جنيه',
      'ماتريل شفاف سميك: 250 جنيه',
    ],
  },
  {
    id: 'offer-die-cut',
    title: 'الاستيكرات القطع (مقاس 5×5 سم) + استيكرات مدارس',
    badge: '15 قطعة + 5 هدية',
    priceText: '100 / 150 / 200 جنيه',
    shippingBadge: 'تنفيذ أي شكل بدون رسوم إضافية',
    shippingNote: 'متاح تنفيذ أي شكل حسب الطلب بدون أي رسوم إضافية',
    linkedImageUrl: '/gallery/WhatsApp Image 2026-12-09 at 4.11.26 PM (1).jpeg',
    details: [
      'ماتريل جاك ورق: باكدج 15 قطعة + 5 هدية = 100 جنيه',
      'ماتريل بلاستيك وتربروف: باكدج 15 قطعة + 5 هدية = 150 جنيه',
      'ماتريل شفاف جلد وتربروف: باكدج 15 قطعة + 5 هدية = 200 جنيه',
      'متاح استيكرات مدارس + تنفيذ أي تصميم خاص مجاناً',
    ],
  },
];
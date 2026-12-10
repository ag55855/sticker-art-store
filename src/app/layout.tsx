import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Sticker Art | EXPRESS WITH STICKERS',
  description: 'إسكنات لابتوب وكيبورد، استيكرات قطع 5×5، عروض، ريفيوهات، وأداة تصميم لابتوب تفاعلية',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}
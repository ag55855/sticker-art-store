import { NextResponse } from 'next/server';
import { initDatabase, sql } from '@/lib/db';
import { STICKER_ART_IMAGES } from '@/data/stickerArtData';

export async function GET() {
  try {
    await initDatabase();

    const stCount = await sql`SELECT COUNT(*)::int AS count FROM stickers`;
    if (stCount[0]?.count === 0) {
      const selectable = STICKER_ART_IMAGES.filter((item) => item.type !== 'review' && item.type !== 'brand');
      for (const item of selectable) {
        await sql`
          INSERT INTO stickers (name, category, price, image_url)
          VALUES (${item.label}, ${item.type}, ${item.suggestedPrice}, ${item.file})
        `;
      }
    }

    const revCount = await sql`SELECT COUNT(*)::int AS count FROM reviews`;
    if (revCount[0]?.count === 0) {
      await sql`
        INSERT INTO reviews (customer_name, comment, image_url, media_type) VALUES
        ('ريفيو عميل واتساب — ضهر وكيبورد', 'ريفيو متأخر سيكا بس المهم إنهم حلوين أوي 💜 والاسكن ضبطته وبقى تحفة', '/gallery/img-03.jpg', 'image'),
        ('ريفيو عميل واتساب — تنسيق ضهر وكيبورد', 'إيه الجمال ده بقى ❤️ طلعت تحفة ومبسوطة بيهم جداً', '/gallery/img-07.jpg', 'image'),
        ('ريفيو عميل واتساب — كيبورد أنمي', 'شكراً طلعت جميلة مبتقصرية 😍', '/gallery/img-10.jpg', 'image')
      `;
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const error = err instanceof Error ? err.message : 'An unexpected error occurred';
    return NextResponse.json({ ok: false, error }, { status: 500 });
  }
}
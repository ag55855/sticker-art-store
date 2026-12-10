import { NextRequest, NextResponse } from 'next/server';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const { image, folder } = await req.json();
    if (!image) return NextResponse.json({ error: 'الصورة أو الفيديو مطلوب' }, { status: 400 });
    const url = await uploadToCloudinary(image, folder || 'sticker-art');
    return NextResponse.json({ url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
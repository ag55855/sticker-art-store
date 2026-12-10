// import { NextRequest, NextResponse } from 'next/server';
// import { initDatabase, sql } from '@/lib/db';

// export async function GET() {
//   try {
//     await initDatabase();
//     const stickers = await sql`SELECT * FROM stickers ORDER BY id DESC`;
//     const reviews = await sql`SELECT * FROM reviews ORDER BY id DESC`;
//     return NextResponse.json({ stickers, reviews });
//   } catch (err: unknown) {
//     const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
//     return NextResponse.json({ error: message }, { status: 500 });
//   }
// }

// export async function POST(req: NextRequest) {
//   try {
//     await initDatabase();
//     const body = await req.json();

//     if (body.type === 'review') {
//       const [row] = await sql`
//         INSERT INTO reviews (customer_name, comment, image_url, media_type)
//         VALUES (
//           ${body.customer_name},
//           ${body.comment},
//           ${body.image_url},
//           ${body.media_type === 'video' ? 'video' : 'image'}
//         )
//         RETURNING *
//       `;
//       return NextResponse.json({ review: row }, { status: 201 });
//     }

//     const [row] = await sql`
//       INSERT INTO stickers (name, category, price, image_url)
//       VALUES (${body.name}, ${body.category || 'piece'}, ${Number(body.price || 150)}, ${body.image_url})
//       RETURNING *
//     `;
//     return NextResponse.json({ sticker: row }, { status: 201 });
//   } catch (err: unknown) {
//     const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
//     return NextResponse.json({ error: message }, { status: 500 });
//   }
// }

// export async function DELETE(req: NextRequest) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const id = Number(searchParams.get('id'));
//     const table = searchParams.get('table') === 'reviews' ? 'reviews' : 'stickers';

//     if (table === 'reviews') {
//       await sql`DELETE FROM reviews WHERE id = ${id}`;
//     } else {
//       await sql`DELETE FROM stickers WHERE id = ${id}`;
//     }
//     return NextResponse.json({ ok: true });
//   } catch (err: unknown) {
//     const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
//     return NextResponse.json({ error: message }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, sql } from '@/lib/db';

export async function GET() {
  try {
    await initDatabase();
    const stickers = await sql`SELECT * FROM stickers ORDER BY id DESC`;
    const reviews = await sql`SELECT * FROM reviews ORDER BY id DESC`;
    return NextResponse.json({ stickers, reviews });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await initDatabase();
    const body = await req.json();

    if (body.type === 'review') {
      const cleanName =
        typeof body.customer_name === 'string' && body.customer_name.trim()
          ? body.customer_name.trim()
          : 'عميل Sticker Art';

      const [row] = await sql`
        INSERT INTO reviews (customer_name, comment, image_url, media_type)
        VALUES (
          ${cleanName},
          ${body.comment || 'تجربة رائعة مع Sticker Art'},
          ${body.image_url},
          ${body.media_type === 'video' ? 'video' : 'image'}
        )
        RETURNING *
      `;
      return NextResponse.json({ review: row }, { status: 201 });
    }

    const [row] = await sql`
      INSERT INTO stickers (name, category, price, image_url)
      VALUES (
        ${body.name},
        ${body.category || 'piece'},
        ${Number(body.price ?? 150)},
        ${body.image_url}
      )
      RETURNING *
    `;
    return NextResponse.json({ sticker: row }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await initDatabase();
    const body = await req.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: 'معرف العنصر غير صالح' }, { status: 400 });
    }

    if (body.table === 'reviews') {
      const cleanName =
        typeof body.customer_name === 'string' && body.customer_name.trim()
          ? body.customer_name.trim()
          : 'عميل Sticker Art';

      const [updated] = await sql`
        UPDATE reviews
        SET
          customer_name = ${cleanName},
          comment = ${body.comment ?? ''},
          image_url = ${body.image_url},
          media_type = ${body.media_type === 'video' ? 'video' : 'image'}
        WHERE id = ${id}
        RETURNING *
      `;
      return NextResponse.json({ review: updated });
    }

    const [updated] = await sql`
      UPDATE stickers
      SET
        name = ${body.name},
        category = ${body.category || 'piece'},
        price = ${Number(body.price ?? 0)},
        image_url = ${body.image_url}
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json({ sticker: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get('id'));
    const table = searchParams.get('table') === 'reviews' ? 'reviews' : 'stickers';

    if (table === 'reviews') {
      await sql`DELETE FROM reviews WHERE id = ${id}`;
    } else {
      await sql`DELETE FROM stickers WHERE id = ${id}`;
    }
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
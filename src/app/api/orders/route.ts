// import { NextRequest, NextResponse } from 'next/server';
// import { initDatabase, sql } from '@/lib/db';
// import { uploadToCloudinary } from '@/lib/cloudinary';

// export async function GET() {
//   try {
//     await initDatabase();
//     const orders = await sql`SELECT * FROM orders ORDER BY created_at DESC`;
//     return NextResponse.json({ orders });
//   } catch (err: unknown) {
//     return NextResponse.json(
//       { error: err instanceof Error ? err.message : 'An unexpected error occurred' },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(req: NextRequest) {
//   try {
//     await initDatabase();
//     const body = await req.json();

//     let previewUrl = '';
//     if (body.design_preview_base64) {
//       previewUrl = await uploadToCloudinary(body.design_preview_base64, 'sticker-art/orders');
//     }

//     const [order] = await sql`
//       INSERT INTO orders (
//         customer_name, customer_phone, customer_address, governorate,
//         laptop_size, material_type, total_price, design_preview_url, items_json
//       )
//       VALUES (
//         ${body.customer_name}, ${body.customer_phone}, ${body.customer_address}, ${body.governorate},
//         ${body.laptop_size}, ${body.material_type}, ${Number(body.total_price)}, ${previewUrl},
//         ${JSON.stringify(body.items_json || [])}
//       )
//       RETURNING *
//     `;

//     return NextResponse.json({ order }, { status: 201 });
//   } catch (err: unknown) {
//     return NextResponse.json(
//       { error: err instanceof Error ? err.message : 'An unexpected error occurred' },
//       { status: 500 }
//     );
//   }
// }

// export async function PATCH(req: NextRequest) {
//   try {
//     const { id, status } = await req.json();
//     await sql`UPDATE orders SET status = ${status} WHERE id = ${Number(id)}`;
//     return NextResponse.json({ ok: true });
//   } catch (err: unknown) {
//     return NextResponse.json(
//       { error: err instanceof Error ? err.message : 'An unexpected error occurred' },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, sql } from '@/lib/db';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function GET() {
  try {
    await initDatabase();
    const orders = await sql`SELECT * FROM orders ORDER BY created_at DESC`;
    return NextResponse.json({ orders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await initDatabase();
    const body = await req.json();

    let previewUrl = '';
    if (body.design_preview_base64) {
      previewUrl = await uploadToCloudinary(body.design_preview_base64, 'sticker-art/orders');
    }

    const [order] = await sql`
      INSERT INTO orders (
        customer_name, customer_phone, customer_address, governorate,
        laptop_size, material_type, total_price, design_preview_url, items_json
      )
      VALUES (
        ${body.customer_name}, ${body.customer_phone}, ${body.customer_address}, ${body.governorate},
        ${body.laptop_size}, ${body.material_type}, ${Number(body.total_price)}, ${previewUrl},
        ${JSON.stringify(body.items_json || [])}
      )
      RETURNING *
    `;

    return NextResponse.json({ order }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    await sql`UPDATE orders SET status = ${status} WHERE id = ${Number(id)}`;
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'معرف الطلب مطلوب' }, { status: 400 });
    }
    await sql`DELETE FROM orders WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
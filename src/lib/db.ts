// @ts-expect-error: install with `npm install @neondatabase/serverless`
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing');
}

export const sql = neon(process.env.DATABASE_URL);

export async function initDatabase() {
  await sql`
    CREATE TABLE IF NOT EXISTS stickers (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'piece',
      price NUMERIC NOT NULL DEFAULT 150,
      image_url TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_address TEXT NOT NULL,
      governorate TEXT NOT NULL,
      laptop_size TEXT NOT NULL,
      material_type TEXT NOT NULL,
      total_price NUMERIC NOT NULL,
      design_preview_url TEXT,
      items_json JSONB NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      comment TEXT NOT NULL,
      image_url TEXT NOT NULL,
      media_type TEXT NOT NULL DEFAULT 'image',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  await sql`
    ALTER TABLE reviews ADD COLUMN IF NOT EXISTS media_type TEXT NOT NULL DEFAULT 'image';
  `;
}
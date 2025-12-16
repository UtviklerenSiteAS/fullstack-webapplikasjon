-- products.sql
-- SQLite-friendly schema + seed data for a simple products table.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  currency TEXT NOT NULL DEFAULT 'NOK',
  image_path TEXT,
  category TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO products (name, description, price_cents, currency, image_path, category)
VALUES
  ('Essential Tee', 'Myk t-skjorte i bomull med normal passform.', 29900, 'NOK', '/window.svg', 'Tops'),
  ('Relaxed Hoodie', 'Hettegenser i børstet kvalitet med snøring.', 69900, 'NOK', '/vercel.svg', 'Outerwear'),
  ('Straight Denim', 'Klassisk jeans med rett ben og høy midje.', 89900, 'NOK', '/next.svg', 'Bottoms'),
  ('Minimal Sneaker', 'Hvit sneaker med ren silhuett for hverdagsbruk.', 119900, 'NOK', '/globe.svg', 'Shoes'),
  ('Wool Blend Coat', 'Frakk i ullblanding – varm og tidløs.', 199900, 'NOK', 'app/assets/images/header.png', 'Outerwear'),
  ('Everyday Tote', 'Romslig tote-bag med solide håndtak.', 49900, 'NOK', '/file.svg', 'Accessories');

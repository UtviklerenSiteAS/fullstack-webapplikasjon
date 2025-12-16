## Fashioo (Next.js + Tailwind + Supabase)

Dette prosjektet er en enkel “fashion shop”-frontend med:

- **Next.js App Router**
- **Tailwind CSS**
- **Supabase (Postgres)** for produkter
- **Responsiv navbar** + fullscreen hero header
- **Produktkort** som kan scrolles horisontalt (x-akse)

---

## Lokal oppstart (fra installasjon til ferdig)

### Forutsetninger

- **Node.js**: anbefalt **Node 20+** (LTS)
- **npm** (følger med Node)
- En **Supabase**-konto (gratis fungerer)

---

## 1) Installer og start prosjektet lokalt

1. **Klon repoet** og gå inn i prosjektmappen.
2. **Installer avhengigheter**:

```bash
cd root
npm install
```

3. **Start dev-server**:

```bash
npm run dev
```

4. Åpne appen i nettleseren:
   - `http://localhost:3000`

> Appen vil fungere uten Supabase også (den bruker fallback-data), men du får “ekte” produkter når Supabase er satt opp.

---

## 2) Sett opp Supabase (database + tabell + seed data)

### A) Opprett Supabase-prosjekt

1. Gå til Supabase og opprett et nytt prosjekt.
2. Vent til databasen er klar.

### B) Lag `products`-tabellen og importer produkter

1. Åpne **SQL Editor** i Supabase.
2. Kopier inn innholdet fra:
   - `root/sql/products.sql`
3. Kjør scriptet.

Dette scriptet:
- lager `public.products`
- aktiverer **RLS**
- lager en policy som tillater **public SELECT** (slik at frontend kan lese produktene)
- legger inn eksempelprodukter

---

## 3) Koble appen til Supabase (env-variabler)

I Supabase-prosjektet finner du:
- **Project URL**
- **anon public key**

Lag en fil `root/.env.local` (lokalt) og legg inn:

```bash
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Start dev-serveren på nytt etterpå:

```bash
npm run dev
```

---

## 4) Verifiser at alt fungerer

### Produkter (Supabase)

1. Åpne `http://localhost:3000`
2. Scroll ned til **Produkter**
3. Du skal se produktkortene i en horisontal liste (x-scroll)

Hvis du ikke ser produkter fra databasen:
- sjekk at `products.sql` er kjørt i Supabase
- sjekk at `.env.local` er riktig (URL + anon key)
- sjekk at tabellen heter **`public.products`**
- sjekk at RLS-policy for **SELECT** finnes (scriptet lager den)

### Hero “fullscreen minus navbar”

Hero-headeren er satt til:
- `calc(100svh - var(--nav-h))`

Navbaren måler sin egen høyde og setter CSS-variabelen `--nav-h`.

---

## Scripts (nyttige kommandoer)

```bash
# start lokalt
npm run dev

# lint
npm run lint

# build
npm run build

# kjør production build lokalt
npm run start
```

---

## Viktige filer

- **Forside/hero + produkter**: `app/page.tsx`
- **Navbar (responsiv + måler høyde)**: `app/components/Navbar.tsx`
- **Produktkort UI**: `app/components/ProductCard.tsx`
- **Supabase client helper**: `lib/supabase.ts`
- **Supabase SQL schema + seed**: `sql/products.sql`

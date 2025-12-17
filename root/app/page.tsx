import Image from "next/image";
import headerImage from "./assets/images/header.png";
import Link from "next/link";
import { ProductCard, type Product } from "./components/ProductCard";
import { getSupabaseClient } from "@/lib/supabase";
import { CartSection } from "./components/CartSection";

const fallbackProducts: Product[] = [
  {
    id: 1,
    name: "Essential Tee",
    description: "Myk t-skjorte i bomull med normal passform.",
    priceCents: 29900,
    image: "/window.svg",
    category: "Tops",
  },
  {
    id: 2,
    name: "Relaxed Hoodie",
    description: "Hettegenser i børstet kvalitet med snøring.",
    priceCents: 69900,
    image: "/vercel.svg",
    category: "Outerwear",
  },
  {
    id: 3,
    name: "Straight Denim",
    description: "Klassisk jeans med rett ben og høy midje.",
    priceCents: 89900,
    image: "/next.svg",
    category: "Bottoms",
  },
  {
    id: 4,
    name: "Minimal Sneaker",
    description: "Hvit sneaker med ren silhuett for hverdagsbruk.",
    priceCents: 119900,
    image: "/globe.svg",
    category: "Shoes",
  },
  {
    id: 5,
    name: "Wool Blend Coat",
    description: "Frakk i ullblanding – varm og tidløs.",
    priceCents: 199900,
    image: "/file.svg",
    category: "Outerwear",
  },
  {
    id: 6,
    name: "Everyday Tote",
    description: "Romslig tote-bag med solide håndtak.",
    priceCents: 49900,
    image: "/file.svg",
    category: "Accessories",
  },
];

type DbProductRow = {
  id: number | string;
  name: string;
  description: string;
  price_cents: number;
  image_path: string;
  category: string | null;
};

async function getProducts(): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return fallbackProducts;

  const { data, error } = await supabase
    .from("products")
    .select("id,name,description,price_cents,image_path,category")
    .order("id", { ascending: true })
    .returns<DbProductRow[]>();

  if (error || !data) return fallbackProducts;

  return data.map((p) => ({
    id: Number(p.id),
    name: p.name,
    description: p.description,
    priceCents: p.price_cents,
    image: p.image_path,
    category: p.category ?? undefined,
  }));
}

export default async function Home() {
  const products = await getProducts();
  return (
    <main>
      <header className="relative min-h-[calc(100svh-var(--nav-h,64px))] w-full">
        <Image
          src={headerImage}
          alt="Fashioo header"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[calc(100svh-var(--nav-h,64px))] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Fashioo
          </h1>
          <p className="mt-4 max-w-prose text-white/85">
            Moderne mote – med et rent og responsivt design.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#produkter"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/90"
            >
              Se produkter
            </Link>
            <Link
              href="#kontakt"
              className="rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Kontakt oss
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section id="produkter" className="scroll-mt-24 border-t border-black/10 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Produkter</h2>
              <p className="mt-2 text-black/70">Populære varer akkurat nå.</p>
            </div>
            <Link href="#handle" className="text-sm font-semibold text-black/80 hover:text-black">
              Til handlekurv →
            </Link>
          </div>

          <div className="mt-6 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            {products.map((p) => (
              <div
                key={p.id}
                className="w-[80%] shrink-0 snap-start sm:w-[360px] lg:w-[340px]"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>

        <section id="om" className="scroll-mt-24 border-t border-black/10 py-12">
          <h2 className="text-xl font-semibold">Om</h2>
          <p className="mt-2 text-black/70">Kort om Fashioo og konseptet.</p>
        </section>

        <section id="kontakt" className="scroll-mt-24 border-t border-black/10 py-12">
          <h2 className="text-xl font-semibold">Kontakt</h2>
          <p className="mt-2 text-black/70">Kontaktinfo/Skjema kommer her.</p>
        </section>

        <section id="handle" className="scroll-mt-24 border-t border-black/10 py-12">
          <h2 className="text-xl font-semibold">Handle</h2>
          <p className="mt-2 text-black/70">Varer du har lagt til i handlekurven.</p>
          <CartSection />
        </section>
      </div>
    </main>
  );
}


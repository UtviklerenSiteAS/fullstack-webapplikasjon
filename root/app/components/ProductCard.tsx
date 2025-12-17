"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

export type Product = {
  id: number;
  name: string;
  description: string;
  priceCents: number;
  image: string;
  category?: string;
};

function formatPriceNok(priceCents: number) {
  const value = priceCents / 100;
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency: "NOK",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{product.name}</h3>
            {product.category ? (
              <p className="mt-0.5 text-xs text-black/55">{product.category}</p>
            ) : null}
          </div>
          <p className="shrink-0 text-sm font-semibold">{formatPriceNok(product.priceCents)}</p>
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-black/70">{product.description}</p>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              addItem({
                id: product.id,
                name: product.name,
                priceCents: product.priceCents,
                image: product.image,
              });

              const el = document.getElementById("handle");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-black/90"
          >
            Legg i kurv
          </button>
          <Link
            href="#produkter"
            className="inline-flex items-center justify-center rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black/80 hover:bg-black/5 hover:text-black"
          >
            Se mer
          </Link>
        </div>
      </div>
    </article>
  );
}

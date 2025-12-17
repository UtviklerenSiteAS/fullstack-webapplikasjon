"use client";

import Image from "next/image";
import { useCart } from "./CartProvider";

function formatPriceNok(priceCents: number) {
  const value = priceCents / 100;
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency: "NOK",
    maximumFractionDigits: 0,
  }).format(value);
}

export function CartSection() {
  const { items, totalItems, totalPriceCents, addItem, decreaseItem, removeItem, clear } =
    useCart();

  return (
    <div className="mt-6">
      {items.length === 0 ? (
        <div className="rounded-2xl border border-black/10 bg-black/5 p-4">
          <p className="text-sm text-black/70">Handlekurven er tom.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-black/70">
              {totalItems} vare{totalItems === 1 ? "" : "r"} i handlekurven
            </p>
            <button
              type="button"
              onClick={clear}
              className="text-sm font-semibold text-black/70 hover:text-black"
            >
              Tøm handlekurv
            </button>
          </div>

          <ul className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {items.map((it) => (
              <li key={it.id} className="flex gap-4 p-4">
                <div className="relative h-20 w-16 overflow-hidden rounded-lg bg-black/5">
                  <Image
                    src={it.image}
                    alt={it.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{it.name}</p>
                      <p className="mt-1 text-sm text-black/60">
                        {formatPriceNok(it.priceCents)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(it.id)}
                      className="text-sm font-semibold text-black/60 hover:text-black"
                    >
                      Fjern
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => decreaseItem(it.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-sm font-semibold hover:bg-black/5"
                      aria-label="Reduser antall"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold">
                      {it.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => addItem({ id: it.id, name: it.name, priceCents: it.priceCents, image: it.image }, 1)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-sm font-semibold hover:bg-black/5"
                      aria-label="Øk antall"
                    >
                      +
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-4">
            <p className="text-sm font-semibold">Totalt</p>
            <p className="text-sm font-semibold">{formatPriceNok(totalPriceCents)}</p>
          </div>

          <button
            type="button"
            className="w-full rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-black/90"
          >
            Gå til checkout
          </button>
        </div>
      )}
    </div>
  );
}

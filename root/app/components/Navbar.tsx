"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";

const links = [
  { label: "Hjem", href: "/" },
  { label: "Produkter", href: "#produkter" },
  { label: "Om", href: "#om" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const { totalItems } = useCart();

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const setNavHeight = () => {
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--nav-h", `${Math.round(h)}px`);
    };

    setNavHeight();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", setNavHeight);
      return () => window.removeEventListener("resize", setNavHeight);
    }

    const ro = new ResizeObserver(setNavHeight);
    ro.observe(el);
    window.addEventListener("resize", setNavHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", setNavHeight);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight"
          onClick={() => setOpen(false)}
          aria-label="Fashioo - til forsiden"
        >
          Fashioo
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-black/80 hover:text-black"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#handle"
            className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-black/90"
          >
            Handle{totalItems > 0 ? ` (${totalItems})` : ""}
          </Link>

          {!loading ? (
            user ? (
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  router.refresh();
                }}
                className="text-sm font-semibold text-black/70 hover:text-black"
              >
                Logg ut
              </button>
            ) : (
              <Link
                href="/login"
                className="text-sm font-semibold text-black/70 hover:text-black"
              >
                Logg inn
              </Link>
            )
          ) : null}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-black/80 hover:bg-black/5 hover:text-black md:hidden"
          aria-label={open ? "Lukk meny" : "Åpne meny"}
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={
          open
            ? "md:hidden border-t border-black/10 bg-white"
            : "md:hidden hidden border-t border-black/10 bg-white"
        }
      >
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-black/80 hover:bg-black/5 hover:text-black"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="#handle"
              className="mt-1 rounded-md bg-black px-3 py-2 text-center text-sm font-semibold text-white hover:bg-black/90"
              onClick={() => setOpen(false)}
            >
              Handle{totalItems > 0 ? ` (${totalItems})` : ""}
            </Link>

            {!loading ? (
              user ? (
                <button
                  type="button"
                  className="mt-1 rounded-md border border-black/15 px-3 py-2 text-sm font-semibold text-black/80 hover:bg-black/5 hover:text-black"
                  onClick={async () => {
                    setOpen(false);
                    await signOut();
                    router.refresh();
                  }}
                >
                  Logg ut
                </button>
              ) : (
                <Link
                  href="/login"
                  className="mt-1 rounded-md border border-black/15 px-3 py-2 text-center text-sm font-semibold text-black/80 hover:bg-black/5 hover:text-black"
                  onClick={() => setOpen(false)}
                >
                  Logg inn
                </Link>
              )
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

import Image from "next/image";
import headerImage from "./assets/images/header.png";
import Link from "next/link";

export default function Home() {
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
          <h2 className="text-xl font-semibold">Produkter</h2>
          <p className="mt-2 text-black/70">Her kommer produktoversikten.</p>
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
          <p className="mt-2 text-black/70">CTA/handlekurv/checkout kommer her.</p>
        </section>
      </div>
    </main>
  );
}


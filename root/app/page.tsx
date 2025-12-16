export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Fashioo</h1>
        <p className="mt-3 max-w-prose text-black/70">
          Moderne mote – med et rent og responsivt design.
        </p>
      </section>

      <section id="produkter" className="scroll-mt-24 border-t border-black/10 py-12">
        <h2 className="text-xl font-semibold">Produkter</h2>
        <p className="mt-2 text-black/70">
          Her kommer produktoversikten.
        </p>
      </section>

      <section id="om" className="scroll-mt-24 border-t border-black/10 py-12">
        <h2 className="text-xl font-semibold">Om</h2>
        <p className="mt-2 text-black/70">
          Kort om Fashioo og konseptet.
        </p>
      </section>

      <section id="kontakt" className="scroll-mt-24 border-t border-black/10 py-12">
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p className="mt-2 text-black/70">
          Kontaktinfo/Skjema kommer her.
        </p>
      </section>

      <section id="handle" className="scroll-mt-24 border-t border-black/10 py-12">
        <h2 className="text-xl font-semibold">Handle</h2>
        <p className="mt-2 text-black/70">CTA/handlekurv/checkout kommer her.</p>
      </section>
    </main>
  );
}


"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type Mode = "signin" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!supabase) {
      setError(
        "Mangler NEXT_PUBLIC_SUPABASE_URL eller NEXT_PUBLIC_SUPABASE_ANON_KEY i .env.local"
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push("/");
        router.refresh();
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;

        // If email confirmations are enabled, session may be null until confirmed.
        if (!data.session) {
          setInfo("Sjekk e-post for bekreftelse, og logg inn etterpå.");
        } else {
          router.push("/");
          router.refresh();
        }
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err && "message" in err
            ? String((err as { message: unknown }).message)
            : "Noe gikk galt";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        {mode === "signin" ? "Logg inn" : "Opprett konto"}
      </h1>
      <p className="mt-2 text-sm text-black/70">
        {mode === "signin"
          ? "Logg inn med e-post og passord."
          : "Opprett en ny konto med e-post og passord."}
      </p>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={
            mode === "signin"
              ? "rounded-full bg-black px-4 py-2 text-sm font-semibold text-white"
              : "rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black/80 hover:bg-black/5"
          }
        >
          Logg inn
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={
            mode === "signup"
              ? "rounded-full bg-black px-4 py-2 text-sm font-semibold text-white"
              : "rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black/80 hover:bg-black/5"
          }
        >
          Opprett konto
        </button>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium">E-post</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
            required
            className="mt-1 w-full rounded-xl border border-black/15 px-3 py-2 text-sm outline-none focus:border-black/40"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Passord</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            required
            minLength={6}
            className="mt-1 w-full rounded-xl border border-black/15 px-3 py-2 text-sm outline-none focus:border-black/40"
          />
          <p className="mt-1 text-xs text-black/50">Minst 6 tegn.</p>
        </div>

        {error ? (
          <p className="rounded-xl border border-red-500/30 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        {info ? (
          <p className="rounded-xl border border-black/10 bg-black/5 px-3 py-2 text-sm text-black/80">
            {info}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-black/90 disabled:opacity-60"
        >
          {loading ? "Vennligst vent..." : mode === "signin" ? "Logg inn" : "Opprett konto"}
        </button>
      </form>

      <p className="mt-6 text-xs text-black/60">
        Supabase Auth må være aktivert i prosjektet ditt (Email provider).
      </p>
    </main>
  );
}

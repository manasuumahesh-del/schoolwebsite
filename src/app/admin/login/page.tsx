"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { DEMO_CREDENTIALS, store } from "@/lib/data/store";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(params.get("error") === "forbidden" ? "This account does not have administrator access." : "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    setBusy(true); setError("");
    try {
      await store.signIn(email.trim(), password);
      const next = params.get("next");
      router.replace(next && next.startsWith("/admin") ? next : "/admin");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" type="email" autoComplete="username" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input id="password" type="password" autoComplete="current-password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className="btn-navy w-full">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />} Sign in
      </button>
      {store.mode === "demo" && (
        <div className="rounded-xl bg-gold-50 p-4 text-sm text-gold-700 ring-1 ring-gold-200">
          <p className="font-semibold">Demo mode (Supabase not connected)</p>
          <p className="mt-1">Email: <code>{DEMO_CREDENTIALS.email}</code> · Password: <code>{DEMO_CREDENTIALS.password}</code></p>
          <button type="button" onClick={() => { setEmail(DEMO_CREDENTIALS.email); setPassword(DEMO_CREDENTIALS.password); }} className="mt-2 font-semibold underline">Fill demo login</button>
        </div>
      )}
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy-950 lg:block">
        <Image src="/images/gallery/gate-night.jpg" alt="" fill priority sizes="50vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="font-kannada text-2xl text-gold-300">ಶಾಂತಿನಿಕೇತನ ವಿದ್ಯಾ ಮಂದಿರ</p>
          <p className="mt-2 font-display text-4xl">Staff & administration</p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-white px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <Link href="/" className="mb-10 inline-flex items-center gap-1.5 text-sm text-navy-600 hover:text-navy-900"><ArrowLeft className="h-4 w-4" aria-hidden />Back to website</Link>
          <Image src="/images/logo.png" alt="Shanthinikethana Vidya Mandir" width={72} height={72} className="h-16 w-16 rounded-full ring-2 ring-gold-400" />
          <h1 className="mt-6 font-display text-3xl text-navy-900">Sign in to the dashboard</h1>
          <p className="mb-8 mt-2 text-sm text-navy-500">For authorised school staff only.</p>
          <Suspense><LoginForm /></Suspense>
        </motion.div>
      </div>
    </main>
  );
}

"use client";
import { useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { store } from "@/lib/data/store";
import { AdminTitle, useAdminUser } from "@/components/admin/AdminShell";
import { useToast } from "@/components/admin/Toast";

const MIN_LENGTH = 10;
const MAX_BYTES = 72; // Supabase (bcrypt) limit

function validate(current: string, next: string, confirm: string): string {
  if (!current || !next || !confirm) return "Fill in all three fields.";
  if (next.length < MIN_LENGTH) return `The new password must have at least ${MIN_LENGTH} characters.`;
  if (new TextEncoder().encode(next).length > MAX_BYTES) return "The new password is too long.";
  if (next === current) return "The new password must be different from the current one.";
  if (next !== confirm) return "The new passwords do not match.";
  return "";
}

export default function ChangePasswordPage() {
  const user = useAdminUser();
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const demo = store.mode === "demo";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validate(current, next, confirm);
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      await store.changePassword(current, next);
      setCurrent(""); setNext(""); setConfirm(""); setShow(false);
      toast("Password changed");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const type = show ? "text" : "password";
  return (
    <>
      <AdminTitle title="Change password" description={user ? `For ${user.email}` : undefined} />
      <form onSubmit={submit} noValidate className="max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <input type="email" name="username" autoComplete="username" value={user?.email ?? ""} readOnly hidden />
        <div>
          <label htmlFor="current-password" className="label">Current password</label>
          <input id="current-password" type={type} autoComplete="current-password" className="field" value={current} onChange={(e) => setCurrent(e.target.value)} />
        </div>
        <div>
          <label htmlFor="new-password" className="label">New password</label>
          <input id="new-password" type={type} autoComplete="new-password" aria-describedby="password-hint" className="field" value={next} onChange={(e) => setNext(e.target.value)} />
          <p id="password-hint" className="mt-1 text-xs text-slate-500">At least {MIN_LENGTH} characters.</p>
        </div>
        <div>
          <label htmlFor="confirm-password" className="label">Type the new password again</label>
          <input id="confirm-password" type={type} autoComplete="new-password" className="field" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show} className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 hover:text-navy-900">
          {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />} {show ? "Hide passwords" : "Show passwords"}
        </button>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
        {demo && <p className="rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-700">The password cannot be changed in demo mode.</p>}
        <button type="submit" disabled={busy || demo} className="btn-navy w-full disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <KeyRound className="h-4 w-4" aria-hidden />} Change password
        </button>
        <p className="text-xs text-slate-500">Other devices signed in to this account will be signed out.</p>
      </form>
    </>
  );
}

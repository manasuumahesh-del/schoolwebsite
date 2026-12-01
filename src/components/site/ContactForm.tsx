"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { store } from "@/lib/data/store";
import { contactSchema, fieldErrors } from "@/lib/validation";

const empty = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: "" }));
  };
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = contactSchema.safeParse(v);
    if (!p.success) return setErrors(fieldErrors(p.error));
    setState("sending");
    try {
      await store.create("contact_messages", p.data, false);
      setState("done");
      setV(empty);
    } catch (err) {
      setMsg((err as Error).message);
      setState("error");
    }
  }
  if (state === "done")
    return (
      <div className="py-10 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-crest-leaf" aria-hidden />
        <h3 className="mt-5 font-display text-2xl text-navy-900">Message sent</h3>
        <p className="mt-2 text-navy-700/80">The school office will reply to you soon.</p>
        <button onClick={() => setState("idle")} className="btn-outline mt-6">Write another message</button>
      </div>
    );
  const f = (k: keyof typeof empty, label: string, props: any = {}) => (
    <div className={props.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`c-${k}`} className="label">{label}</label>
      {props.area ? (
        <textarea id={`c-${k}`} rows={5} className={clsx("field", errors[k] && "field-error")} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} />
      ) : (
        <input id={`c-${k}`} type={props.type ?? "text"} className={clsx("field", errors[k] && "field-error")} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} />
      )}
      {errors[k] && <p className="mt-1.5 text-sm text-red-600">{errors[k]}</p>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {f("name", "Your name *")}
      {f("email", "Email *", { type: "email" })}
      {f("phone", "Phone", { type: "tel" })}
      {f("subject", "Subject *")}
      {f("message", "Message *", { area: true, wide: true })}
      {state === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">{msg}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn-navy">
          {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Sending…</> : "Send message"}
        </button>
      </div>
    </form>
  );
}

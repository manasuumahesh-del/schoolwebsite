"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { store } from "@/lib/data/store";
import { CLASS_OPTIONS } from "@/lib/site";
import { enquirySchema, fieldErrors } from "@/lib/validation";

const empty = { student_name: "", parent_name: "", phone: "", email: "", class_applying: "", previous_school: "", message: "", website: "" };

export function EnquiryForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: "" }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (v.website) return; // honeypot: bots fill hidden fields
    const parsed = enquirySchema.safeParse(v);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setState("sending");
    setServerError("");
    try {
      await store.create("admission_enquiries", parsed.data, false);
      setState("done");
      setV(empty);
    } catch (err) {
      setServerError((err as Error).message || "Could not send your enquiry.");
      setState("error");
    }
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm text-red-600">{errors[k]}</p>;
  const cls = (k: string) => clsx("field", errors[k] && "field-error");
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center" role="status">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
              <CheckCircle2 className="mx-auto h-16 w-16 text-crest-leaf" aria-hidden />
            </motion.div>
            <h3 className="mt-6 font-display text-3xl text-navy-900">Enquiry sent</h3>
            <p className="mx-auto mt-3 max-w-md text-navy-700/80">
              Thank you. Our admissions office will call you within two working days to answer your questions and arrange a campus visit.
            </p>
            <button onClick={() => setState("idle")} className="btn-outline mt-8">Send another enquiry</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="student_name" className="label">Student name *</label>
              <input id="student_name" className={cls("student_name")} value={v.student_name} onChange={set("student_name")} autoComplete="off" {...aria("student_name")} />
              {err("student_name")}
            </div>
            <div>
              <label htmlFor="parent_name" className="label">Parent / guardian name *</label>
              <input id="parent_name" className={cls("parent_name")} value={v.parent_name} onChange={set("parent_name")} autoComplete="name" {...aria("parent_name")} />
              {err("parent_name")}
            </div>
            <div>
              <label htmlFor="phone" className="label">Mobile number *</label>
              <input id="phone" type="tel" inputMode="tel" placeholder="98xxxxxxxx" className={cls("phone")} value={v.phone} onChange={set("phone")} autoComplete="tel" {...aria("phone")} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="email" className="label">Email *</label>
              <input id="email" type="email" className={cls("email")} value={v.email} onChange={set("email")} autoComplete="email" {...aria("email")} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="class_applying" className="label">Class applying for *</label>
              <select id="class_applying" className={cls("class_applying")} value={v.class_applying} onChange={set("class_applying")} {...aria("class_applying")}>
                <option value="">Select class</option>
                {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
              {err("class_applying")}
            </div>
            <div>
              <label htmlFor="previous_school" className="label">Previous school</label>
              <input id="previous_school" className={cls("previous_school")} value={v.previous_school} onChange={set("previous_school")} placeholder="If applicable" />
              {err("previous_school")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="label">Message</label>
              <textarea id="message" rows={4} className={cls("message")} value={v.message} onChange={set("message")} placeholder="Questions about fees, transport, visit timings…" />
              {err("message")}
            </div>
            <input type="text" name="website" value={v.website} onChange={set("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
            {state === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">{serverError} Please try again or call {"98458 04969"}.</p>}
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-navy-500">We use these details only to respond to your enquiry.</p>
              <button type="submit" disabled={state === "sending"} className="btn-gold">
                {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : "Send enquiry"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

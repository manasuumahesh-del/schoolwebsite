"use client";
import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { store } from "@/lib/data/store";
import { CONTENT_FIELDS } from "@/lib/admin/resources";
import { sampleContent } from "@/lib/data/sample";
import { AdminTitle } from "@/components/admin/AdminShell";
import { useToast } from "@/components/admin/Toast";

export default function ContentPage() {
  const toast = useToast();
  const [values, setValues] = useState<Record<string, string>>({});
  const [original, setOriginal] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    store.list<{ key: string; value: string }>("site_content").then((rows) => {
      const v = { ...sampleContent };
      rows.forEach((r) => (v[r.key] = r.value));
      setValues(v); setOriginal(v); setLoading(false);
    }).catch((e) => { toast(e.message, "error"); setLoading(false); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changed = Object.keys(values).filter((k) => values[k] !== original[k]);

  async function save() {
    for (const k of ["stat_students", "stat_teachers", "stat_years", "stat_results"])
      if (values[k] && !/^\d{1,6}$/.test(values[k])) return toast("Statistics must be whole numbers", "error");
    setSaving(true);
    try {
      for (const k of changed) await store.upsertContent(k, values[k].trim());
      setOriginal(values);
      toast(`Saved ${changed.length} change${changed.length === 1 ? "" : "s"}. The website updates within a minute.`);
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loader2 className="h-6 w-6 animate-spin text-navy-600" aria-label="Loading" />;

  return (
    <div className="pb-24">
      <AdminTitle title="Website content" description="Edit headlines, messages and school information shown on the public website." />
      <div className="space-y-6">
        {CONTENT_FIELDS.map((g) => (
          <section key={g.group} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
            <h2 className="mb-4 font-display text-xl text-navy-900">{g.group}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key} className={f.long ? "md:col-span-2" : ""}>
                  <label htmlFor={f.key} className="mb-1 block text-xs font-semibold text-slate-600">{f.label}</label>
                  {f.long ? (
                    <textarea id={f.key} rows={4} className="a-input" value={values[f.key] ?? ""} maxLength={5000} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
                  ) : (
                    <input id={f.key} className="a-input" value={values[f.key] ?? ""} maxLength={300} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-64">
        <div className="flex items-center justify-end gap-4">
          <span className="text-sm text-slate-500">{changed.length ? `${changed.length} unsaved change${changed.length === 1 ? "" : "s"}` : "All changes saved"}</span>
          <button onClick={save} disabled={!changed.length || saving} className="a-btn bg-navy-800 text-white hover:bg-navy-700">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

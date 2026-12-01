"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, Loader2, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";
import clsx from "clsx";
import { store } from "@/lib/data/store";
import type { Field, Resource } from "@/lib/admin/resources";
import { AdminTitle, Badge, useAdminUser } from "./AdminShell";
import { useToast } from "./Toast";

type Row = Record<string, any>;

function fmt(v: any, kind?: string) {
  if (v === null || v === undefined || v === "") return <span className="text-slate-300">—</span>;
  switch (kind) {
    case "date": return new Date(String(v).slice(0, 10) + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    case "datetime": return new Date(v).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
    case "badge": return <Badge value={String(v)} />;
    case "bool": return v ? <Check className="h-4 w-4 text-green-600" aria-label="Yes" /> : <X className="h-4 w-4 text-slate-300" aria-label="No" />;
    case "media":
      // eslint-disable-next-line @next/next/no-img-element
      return /\.(mp4|webm)$|youtube|youtu\.be/.test(String(v)) ? <span className="text-xs text-slate-500">Video</span> : <img src={v} alt="" className="h-10 w-14 rounded object-cover" />;
    case "truncate": return <span className="line-clamp-1 max-w-[280px]">{String(v)}</span>;
    default: return String(v);
  }
}

function toCSV(rows: Row[], cols: string[]) {
  const esc = (v: any) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export function ResourceManager({ resource }: { resource: Resource }) {
  const user = useAdminUser();
  const toast = useToast();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [confirm, setConfirm] = useState<Row | null>(null);
  const [page, setPage] = useState(0);
  const PER = 15;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await store.list(resource.table, resource.order));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [resource]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => setPage(0), [q, filter]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) =>
      (!filter || r[resource.filter!.key] === filter) &&
      (!s || resource.searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(s))));
  }, [rows, q, filter, resource]);
  const pageRows = shown.slice(page * PER, page * PER + PER);
  const pages = Math.max(1, Math.ceil(shown.length / PER));

  if (resource.adminOnly && user?.role !== "admin")
    return <p className="rounded-xl bg-white p-8 text-slate-600">Only administrators can manage {resource.title.toLowerCase()}.</p>;

  const exportCSV = () => {
    const cols = ["id", ...resource.fields.map((f) => f.key), "created_at"].filter((c, i, a) => a.indexOf(c) === i);
    const blob = new Blob([toCSV(shown, cols)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${resource.slug}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  async function remove(r: Row) {
    try {
      await store.remove(resource.table, r.id);
      setRows((x) => x.filter((y) => y.id !== r.id));
      toast(`${resource.singular} deleted`);
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setConfirm(null);
    }
  }

  return (
    <div>
      <AdminTitle title={resource.title} description={resource.description}
        action={
          <div className="flex gap-2">
            <button onClick={exportCSV} className="a-btn border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"><Download className="h-4 w-4" aria-hidden />Export CSV</button>
            {resource.canCreate !== false && (
              <button onClick={() => setEditing({ ...resource.defaults })} className="a-btn bg-navy-800 text-white hover:bg-navy-700"><Plus className="h-4 w-4" aria-hidden />Add {resource.singular.toLowerCase()}</button>
            )}
          </div>
        } />

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${resource.title.toLowerCase()}`} className="a-input pl-9" />
          </label>
          {resource.filter && (
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="a-input sm:w-52" aria-label={`Filter by ${resource.filter.label}`}>
              <option value="">All {resource.filter.label.toLowerCase()}</option>
              {resource.filter.options.map((o) => <option key={o} value={o}>{o.replace(/-/g, " ")}</option>)}
            </select>
          )}
          <p className="text-sm text-slate-500 sm:ml-2">{shown.length} records</p>
        </div>

        {error && <p className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                {resource.columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>{resource.columns.map((c) => <td key={c.key} className="px-4 py-4"><div className="h-4 animate-pulse rounded bg-slate-100" /></td>)}<td /></tr>
                ))
              ) : pageRows.length === 0 ? (
                <tr><td colSpan={resource.columns.length + 1} className="px-4 py-16 text-center text-slate-500">
                  {q || filter ? "No records match your search." : `No ${resource.title.toLowerCase()} yet.`}
                  {resource.canCreate !== false && !q && !filter && (
                    <button onClick={() => setEditing({ ...resource.defaults })} className="ml-2 font-semibold text-navy-700 underline">Add the first one</button>
                  )}
                </td></tr>
              ) : (
                pageRows.map((r) => (
                  <tr key={r.id} className="transition hover:bg-slate-50/80">
                    {resource.columns.map((c) => <td key={c.key} className="px-4 py-3 text-slate-700">{fmt(r[c.key], c.kind)}</td>)}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setEditing(r)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-navy-50 hover:text-navy-800" aria-label={`Edit ${resource.singular}`}><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => setConfirm(r)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${resource.singular}`}><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-600">
            <span>Page {page + 1} of {pages}</span>
            <div className="flex gap-2">
              <button disabled={page === 0} onClick={() => setPage(page - 1)} className="a-btn border border-slate-200">Previous</button>
              <button disabled={page >= pages - 1} onClick={() => setPage(page + 1)} className="a-btn border border-slate-200">Next</button>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {editing && (
          <EditModal resource={resource} initial={editing} onClose={() => setEditing(null)}
            onSaved={(saved, isNew) => {
              setRows((x) => (isNew ? [saved, ...x] : x.map((y) => (y.id === saved.id ? saved : y))));
              setEditing(null);
              toast(`${resource.singular} ${isNew ? "added" : "saved"}`);
            }} />
        )}
        {confirm && (
          <Modal title={`Delete this ${resource.singular.toLowerCase()}?`} onClose={() => setConfirm(null)} narrow>
            <p className="text-sm text-slate-600">This permanently removes the record. It cannot be undone.</p>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setConfirm(null)} className="a-btn border border-slate-200">Keep it</button>
              <button onClick={() => remove(confirm)} className="a-btn bg-red-600 text-white hover:bg-red-700"><Trash2 className="h-4 w-4" aria-hidden />Delete</button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Modal({ title, children, onClose, narrow }: { title: string; children: React.ReactNode; onClose: () => void; narrow?: boolean }) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={title}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.35 }}
        onMouseDown={(e) => e.stopPropagation()}
        className={clsx("max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl", narrow ? "sm:max-w-md" : "sm:max-w-2xl")}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl text-navy-900">{title}</h2>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-slate-100" aria-label="Close"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function EditModal({ resource, initial, onClose, onSaved }: {
  resource: Resource; initial: Row; onClose: () => void; onSaved: (r: Row, isNew: boolean) => void;
}) {
  const isNew = !initial.id;
  const [v, setV] = useState<Row>(() => ({ ...initial, highlights: initial.highlights }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  function validate() {
    const e: Record<string, string> = {};
    for (const f of resource.fields) {
      const val = v[f.key];
      if (f.required && (val === undefined || val === null || String(val).trim() === "")) e[f.key] = `${f.label} is required`;
      else if (f.type === "email" && val && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) e[f.key] = "Enter a valid email";
      else if (f.type === "tel" && val && !/^(\+91)?[6-9]\d{9}$/.test(String(val).replace(/[\s-]/g, ""))) e[f.key] = "Enter a valid 10-digit mobile number";
    }
    if (resource.slug === "testimonials" && v.rating && (v.rating < 1 || v.rating > 5)) e.rating = "Rating must be between 1 and 5";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setErr("");
    const payload: Row = {};
    for (const f of resource.fields) {
      let val = v[f.key];
      if (f.type === "boolean") val = !!val;
      else if (f.type === "number") val = val === "" || val === undefined ? null : Number(val);
      else if (f.type === "tags") val = Array.isArray(val) ? val : String(val ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
      else if (f.type === "tel") val = String(val ?? "").replace(/[\s-]/g, "");
      else if (typeof val === "string") val = val.trim();
      if ((f.type === "date" || f.type === "time") && !val) val = null;
      if (val === "" && !f.required && !["tel", "select", "text"].includes(f.type)) val = null;
      if (val === undefined) val = f.type === "text" || f.type === "tel" || f.type === "select" ? "" : null;
      payload[f.key] = val;
    }
    try {
      if (isNew) {
        const created = await store.create(resource.table, payload);
        onSaved(created!, true);
      } else {
        await store.update(resource.table, initial.id, payload);
        onSaved({ ...initial, ...payload }, false);
      }
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={`${isNew ? "Add" : "Edit"} ${resource.singular.toLowerCase()}`} onClose={onClose}>
      <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
        {resource.fields.map((f) => (
          <FieldInput key={f.key} field={f} value={v[f.key]} error={errors[f.key]}
            onChange={(val) => { setV((s) => ({ ...s, [f.key]: val })); setErrors((x) => ({ ...x, [f.key]: "" })); }} />
        ))}
        {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2" role="alert">{err}</p>}
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4 sm:col-span-2">
          <button type="button" onClick={onClose} className="a-btn border border-slate-200">Cancel</button>
          <button type="submit" disabled={saving} className="a-btn bg-navy-800 text-white hover:bg-navy-700">
            {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}{isNew ? `Add ${resource.singular.toLowerCase()}` : "Save changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function FieldInput({ field: f, value, error, onChange }: { field: Field; value: any; error?: string; onChange: (v: any) => void }) {
  const id = `f-${f.key}`;
  const cls = clsx("a-input", error && "border-red-400");
  let input: React.ReactNode;
  switch (f.type) {
    case "textarea":
      input = <textarea id={id} rows={4} className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />; break;
    case "tags":
      input = <textarea id={id} rows={4} className={cls} value={Array.isArray(value) ? value.join("\n") : value ?? ""} onChange={(e) => onChange(e.target.value)} />; break;
    case "select":
      input = (
        <select id={id} className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          {!f.required && <option value="">—</option>}
          {f.options!.map((o) => <option key={o} value={o}>{o.replace(/-/g, " ")}</option>)}
        </select>
      ); break;
    case "boolean":
      return (
        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-navy-700" />
          {f.label}
        </label>
      );
    case "media":
      input = <MediaInput id={id} value={value} onChange={onChange} />; break;
    default:
      input = (
        <input id={id} className={cls} value={value ?? ""} placeholder={f.placeholder}
          type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "time" ? "time" : f.type === "email" ? "email" : f.type === "tel" ? "tel" : "text"}
          onChange={(e) => onChange(e.target.value)} />
      );
  }
  return (
    <div className={clsx(f.wide && "sm:col-span-2")}>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold text-slate-600">{f.label}{f.required && " *"}</label>
      {input}
      {f.help && !error && <p className="mt-1 text-xs text-slate-400">{f.help}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function MediaInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isVideo = value && /\.(mp4|webm)$|^data:video|youtube|youtu\.be/.test(value);
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setErr("");
    try { onChange(await store.upload(file)); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  return (
    <div>
      <div className="flex gap-2">
        <input id={id} className="a-input" value={value?.startsWith("data:") ? "(uploaded file)" : value ?? ""} placeholder="Paste a URL or upload"
          onChange={(e) => onChange(e.target.value)} />
        <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="a-btn shrink-0 border border-slate-200 bg-slate-50 hover:bg-slate-100">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Upload className="h-4 w-4" aria-hidden />}Upload
        </button>
        <input ref={ref} type="file" accept="image/*,video/mp4,video/webm" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
      {value && !isVideo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Preview" className="mt-2 h-28 rounded-lg object-cover ring-1 ring-slate-200" />
      )}
      {value && isVideo && !/youtube|youtu\.be/.test(value) && <video src={value} className="mt-2 h-28 rounded-lg" muted controls />}
    </div>
  );
}

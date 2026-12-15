/** Client-side data layer used by the admin dashboard and the public forms.
 *
 *  - Supabase mode: real database, auth and storage (access enforced by RLS).
 *  - Demo mode (no Supabase keys): everything is stored in this browser's localStorage,
 *    seeded from ./sample.ts. Demo login: admin@demo.school / demo1234.
 */
import { isSupabaseConfigured } from "../supabase/config";
import { getBrowserClient } from "../supabase/client";
import type { Role } from "../types";
import {
  sampleAchievements, sampleAnnouncements, sampleContent, sampleEvents, sampleGallery,
  samplePrograms, sampleStudents, sampleTeachers, sampleTestimonials,
} from "./sample";

export type TableName =
  | "site_content" | "programs" | "announcements" | "events" | "gallery" | "testimonials"
  | "achievements" | "students" | "teachers" | "admission_enquiries" | "contact_messages";

export type Row = Record<string, any>;
export type Order = { column: string; ascending?: boolean };

export interface SessionUser {
  id: string;
  email: string;
  full_name: string;
  role: Role;
}

export const DEMO_CREDENTIALS = { email: "admin@demo.school", password: "demo1234" };

const MAX_UPLOAD_MB = 50;
const DEMO_MAX_UPLOAD_MB = 3; // localStorage is small; keep demo uploads modest

// ---------------------------------------------------------------------------
// Demo (localStorage) backend
// ---------------------------------------------------------------------------
const DB_KEY = "svm-demo-db-v1";
const SESSION_KEY = "svm-demo-session-v1";
type DemoDB = Record<TableName, Row[]>;

const isBrowser = () => typeof window !== "undefined";
const uid = () =>
  isBrowser() && "randomUUID" in crypto ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
const nowIso = () => new Date().toISOString();

function seedDB(): DemoDB {
  const stamp = <T extends Row>(rows: T[]) => rows.map((r, i) => ({ created_at: new Date(Date.now() - i * 3600_000).toISOString(), ...r }));
  const d = (daysAgo: number) => new Date(Date.now() - daysAgo * 86400_000).toISOString();
  return {
    site_content: Object.entries(sampleContent).map(([key, value]) => ({ id: key, key, value })),
    programs: stamp(samplePrograms),
    announcements: stamp(sampleAnnouncements),
    events: stamp(sampleEvents),
    gallery: stamp(sampleGallery),
    testimonials: stamp(sampleTestimonials),
    achievements: stamp(sampleAchievements),
    students: stamp(sampleStudents),
    teachers: stamp(sampleTeachers),
    admission_enquiries: [
      { id: "enq-1", student_name: "Ishaan R", parent_name: "Raghavendra R", phone: "9811111101", email: "raghu@example.com", class_applying: "LKG", previous_school: null, message: "Is school transport available from Chikkabanavara?", status: "new", created_at: d(0) },
      { id: "enq-2", student_name: "Meera S", parent_name: "Sowmya S", phone: "9811111102", email: "sowmya@example.com", class_applying: "Class 6", previous_school: "Local public school", message: null, status: "contacted", created_at: d(2) },
      { id: "enq-3", student_name: "Arjun P", parent_name: "Pradeep P", phone: "9811111103", email: "pradeep@example.com", class_applying: "Class 1", previous_school: null, message: "We would like to visit on Saturday.", status: "visit-scheduled", created_at: d(4) },
      { id: "enq-4", student_name: "Nidhi K", parent_name: "Kumar K", phone: "9811111104", email: "kumar@example.com", class_applying: "UKG", previous_school: null, message: null, status: "admitted", created_at: d(9) },
    ],
    contact_messages: [
      { id: "msg-1", name: "Lakshmi N", email: "lakshmi@example.com", phone: "9822222201", subject: "Fee structure", message: "Please share the fee structure for Class 3.", status: "new", created_at: d(1) },
    ],
  };
}

function loadDB(): DemoDB {
  if (!isBrowser()) return seedDB();
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return { ...seedDB(), ...JSON.parse(raw) };
  } catch { /* ignore corrupt data */ }
  const db = seedDB();
  saveDB(db);
  return db;
}

function saveDB(db: DemoDB) {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    throw new Error("Browser storage is full. Remove some uploaded files or reset the demo data.");
  }
}

function sortRows(rows: Row[], order?: Order) {
  if (!order) return rows;
  const dir = order.ascending === false ? -1 : 1;
  return [...rows].sort((a, b) => {
    const x = a[order.column], y = b[order.column];
    if (x === y) return 0;
    if (x === null || x === undefined) return 1;
    if (y === null || y === undefined) return -1;
    if (typeof x === "number" && typeof y === "number") return (x - y) * dir;
    if (typeof x === "boolean" && typeof y === "boolean") return (Number(x) - Number(y)) * dir;
    return String(x).localeCompare(String(y)) * dir;
  });
}

const readFileAsDataURL = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Could not read the file."));
    r.readAsDataURL(file);
  });

// ---------------------------------------------------------------------------
// Supabase helpers
// ---------------------------------------------------------------------------
function friendly(error: { message?: string; code?: string } | null): Error {
  const msg = error?.message ?? "Something went wrong.";
  if (/row-level security/i.test(msg)) return new Error("You do not have permission to do this. Ask an administrator to check your role.");
  if (/duplicate key/i.test(msg)) return new Error("A record with the same unique value already exists.");
  if (/violates check constraint/i.test(msg)) return new Error("Some values are not allowed. Please check the form and try again.");
  if (/Failed to fetch|NetworkError/i.test(msg)) return new Error("Could not reach the server. Check your internet connection.");
  return new Error(msg);
}

async function supabaseProfile(): Promise<SessionUser | null> {
  const sb = getBrowserClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from("profiles").select("full_name, role, email").eq("id", user.id).maybeSingle();
  return {
    id: user.id,
    email: profile?.email || user.email || "",
    full_name: profile?.full_name || "",
    role: (profile?.role as Role) || "viewer",
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export const store = {
  mode: (isSupabaseConfigured ? "supabase" : "demo") as "supabase" | "demo",

  async list<T = Row>(table: TableName, order?: Order): Promise<T[]> {
    if (store.mode === "demo") return sortRows(loadDB()[table] ?? [], order) as T[];
    let q = getBrowserClient().from(table).select("*");
    if (order) q = q.order(order.column, { ascending: order.ascending !== false });
    const { data, error } = await q;
    if (error) throw friendly(error);
    return (data ?? []) as T[];
  },

  async count(table: TableName): Promise<number> {
    if (store.mode === "demo") return (loadDB()[table] ?? []).length;
    const { count, error } = await getBrowserClient().from(table).select("*", { count: "exact", head: true });
    if (error) throw friendly(error);
    return count ?? 0;
  },

  /** Insert a row. Public forms pass returnRow = false because visitors cannot read rows back (RLS). */
  async create<T = Row>(table: TableName, values: Row, returnRow = true): Promise<T | null> {
    if (store.mode === "demo") {
      const db = loadDB();
      const row: Row = { id: uid(), created_at: nowIso(), ...values };
      if (table === "admission_enquiries" || table === "contact_messages") {
        if (!returnRow) row.status = "new";
      }
      db[table] = [row, ...(db[table] ?? [])];
      saveDB(db);
      return returnRow ? (row as T) : null;
    }
    const sb = getBrowserClient();
    if (!returnRow) {
      const { error } = await sb.from(table).insert(values);
      if (error) throw friendly(error);
      return null;
    }
    const { data, error } = await sb.from(table).insert(values).select().single();
    if (error) throw friendly(error);
    return data as T;
  },

  async update(table: TableName, id: string, values: Row): Promise<void> {
    if (store.mode === "demo") {
      const db = loadDB();
      db[table] = (db[table] ?? []).map((r) => (r.id === id ? { ...r, ...values, updated_at: nowIso() } : r));
      saveDB(db);
      return;
    }
    const { error } = await getBrowserClient().from(table).update(values).eq("id", id);
    if (error) throw friendly(error);
  },

  async remove(table: TableName, id: string): Promise<void> {
    if (store.mode === "demo") {
      const db = loadDB();
      db[table] = (db[table] ?? []).filter((r) => r.id !== id);
      saveDB(db);
      return;
    }
    const { error } = await getBrowserClient().from(table).delete().eq("id", id);
    if (error) throw friendly(error);
  },

  /** Save one key of the editable website content. */
  async upsertContent(key: string, value: string): Promise<void> {
    if (store.mode === "demo") {
      const db = loadDB();
      const rows = (db.site_content ?? []).filter((r) => r.key !== key);
      db.site_content = [...rows, { id: key, key, value, updated_at: nowIso() }];
      saveDB(db);
      return;
    }
    const { error } = await getBrowserClient().from("site_content").upsert({ key, value }, { onConflict: "key" });
    if (error) throw friendly(error);
  },

  /** Upload an image/video and return its public URL. */
  async upload(file: File): Promise<string> {
    if (!/^(image\/|video\/(mp4|webm))/.test(file.type)) throw new Error("Only images and MP4/WEBM videos can be uploaded.");
    if (store.mode === "demo") {
      if (file.size > DEMO_MAX_UPLOAD_MB * 1024 * 1024)
        throw new Error("In demo mode files must be under " + DEMO_MAX_UPLOAD_MB + " MB. Paste a URL instead, or connect Supabase.");
      return readFileAsDataURL(file);
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error("Files must be under " + MAX_UPLOAD_MB + " MB.");
    const sb = getBrowserClient();
    const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
    const folder = file.type.startsWith("video/") ? "videos" : "images";
    const path = folder + "/" + new Date().getFullYear() + "/" + uid() + "." + ext;
    const { error } = await sb.storage.from("media").upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
    if (error) throw friendly(error);
    return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  },

  // ----- auth -----
  async currentUser(): Promise<SessionUser | null> {
    if (store.mode === "demo") {
      if (!isBrowser()) return null;
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? (JSON.parse(raw) as SessionUser) : null;
      } catch {
        return null;
      }
    }
    try {
      return await supabaseProfile();
    } catch {
      return null;
    }
  },

  async signIn(email: string, password: string): Promise<SessionUser> {
    if (store.mode === "demo") {
      if (email.toLowerCase() !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password)
        throw new Error("Incorrect email or password.");
      const user: SessionUser = { id: "demo-admin", email: DEMO_CREDENTIALS.email, full_name: "Demo Administrator", role: "admin" };
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return user;
    }
    const sb = getBrowserClient();
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(/invalid login/i.test(error.message) ? "Incorrect email or password." : error.message);
    const user = await supabaseProfile();
    if (!user || !["admin", "staff"].includes(user.role)) {
      await sb.auth.signOut();
      throw new Error("This account does not have administrator access.");
    }
    return user;
  },

  /** Change the signed-in user's own password. The current password is checked first. */
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    if (store.mode === "demo") throw new Error("The password cannot be changed in demo mode. Connect Supabase first.");
    const sb = getBrowserClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user?.email) throw new Error("Your session has expired. Please sign in again.");
    const { error: checkError } = await sb.auth.signInWithPassword({ email: user.email, password: currentPassword });
    if (checkError) throw /invalid login/i.test(checkError.message) ? new Error("Your current password is incorrect.") : friendly(checkError);
    const { error } = await sb.auth.updateUser({ password: newPassword });
    if (error) throw friendly(error);
    // Sign out every other device. The password is already changed, so a failure here is not an error for the user.
    await sb.auth.signOut({ scope: "others" }).catch(() => undefined);
  },

  async signOut(): Promise<void> {
    if (store.mode === "demo") {
      if (isBrowser()) localStorage.removeItem(SESSION_KEY);
      return;
    }
    await getBrowserClient().auth.signOut();
  },

  /** Demo mode only: restore the original sample data. */
  resetDemo(): void {
    if (!isBrowser()) return;
    localStorage.removeItem(DB_KEY);
  },
};

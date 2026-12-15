"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, KeyRound, LayoutDashboard, Loader2, LogOut, Menu, RotateCcw, X } from "lucide-react";
import clsx from "clsx";
import { store, type SessionUser } from "@/lib/data/store";
import { RESOURCES } from "@/lib/admin/resources";

const UserCtx = createContext<SessionUser | null>(null);
export const useAdminUser = () => useContext(UserCtx);

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    store.currentUser().then((u) => {
      if (!u || !["admin", "staff"].includes(u.role)) {
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        return;
      }
      setUser(u);
      setChecking(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  if (checking || !user)
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50" role="status">
        <Loader2 className="h-8 w-8 animate-spin text-navy-600" aria-label="Checking your session" />
      </div>
    );

  const nav = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    ...RESOURCES.filter((r) => !r.adminOnly || user.role === "admin").map((r) => ({ href: `/admin/${r.slug}`, label: r.title, icon: r.icon })),
    { href: "/admin/content", label: "Website content", icon: FileText },
  ];

  const logout = async () => {
    await store.signOut();
    router.replace("/admin/login");
  };

  const Sidebar = (
    <div className="flex h-full flex-col bg-navy-950 text-navy-100">
      <Link href="/admin" className="flex items-center gap-3 px-5 py-5">
        <Image src="/images/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-gold-400/70" />
        <div className="leading-tight">
          <p className="font-display text-[15px] text-white">Shanthinikethana</p>
          <p className="text-xs text-gold-300">Admin dashboard</p>
        </div>
      </Link>
      <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Admin">
        <ul className="space-y-0.5">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link href={href} className={clsx("relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                  active ? "text-white" : "text-navy-200/80 hover:bg-white/5 hover:text-white")}>
                  {active && <motion.span layoutId="admin-active" className="absolute inset-0 rounded-lg bg-white/10" />}
                  <Icon className={clsx("relative h-[18px] w-[18px]", active && "text-gold-400")} aria-hidden />
                  <span className="relative">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-navy-200/80 hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" aria-hidden /> View website
        </Link>
        <Link href="/admin/password" className={clsx("flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5 hover:text-white",
          pathname === "/admin/password" ? "bg-white/10 text-white" : "text-navy-200/80")}>
          <KeyRound className="h-4 w-4" aria-hidden /> Change password
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-navy-200/80 hover:bg-white/5 hover:text-white">
          <LogOut className="h-4 w-4" aria-hidden /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <UserCtx.Provider value={user}>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{Sidebar}</aside>
        <AnimatePresence>
          {open && (
            <>
              <motion.div className="fixed inset-0 z-40 bg-navy-950/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
              <motion.aside className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: "spring", bounce: 0, duration: 0.35 }}>
                {Sidebar}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="lg:pl-64">
          {store.mode === "demo" && (
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-gold-100 px-4 py-2 text-center text-xs text-gold-700">
              <span><b>Demo mode:</b> changes are saved only in this browser. Connect Supabase (see README) to go live.</span>
              <button onClick={() => { store.resetDemo(); location.reload(); }} className="inline-flex items-center gap-1 font-semibold underline">
                <RotateCcw className="h-3 w-3" aria-hidden /> Reset demo data
              </button>
            </div>
          )}
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-8">
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-slate-100 lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <p className="hidden text-sm text-slate-500 lg:block">
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
            <div className="flex items-center gap-3">
              <div className="text-right leading-tight">
                <p className="text-sm font-semibold text-slate-800">{user.full_name || user.email}</p>
                <p className="text-xs capitalize text-slate-500">{user.role}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-800 text-sm font-semibold text-white">
                {(user.full_name || user.email).charAt(0).toUpperCase()}
              </span>
            </div>
          </header>
          <main className="p-4 md:p-8">{children}</main>
        </div>
      </div>
    </UserCtx.Provider>
  );
}

export function AdminTitle({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-3xl text-navy-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Badge({ value }: { value: string }) {
  const map: Record<string, string> = {
    new: "bg-sky-100 text-sky-600", contacted: "bg-gold-100 text-gold-700", "visit-scheduled": "bg-purple-100 text-purple-700",
    admitted: "bg-green-100 text-green-700", closed: "bg-slate-100 text-slate-600", replied: "bg-green-100 text-green-700",
    active: "bg-green-100 text-green-700", inactive: "bg-slate-100 text-slate-600", alumni: "bg-purple-100 text-purple-700",
    "on-leave": "bg-gold-100 text-gold-700",
  };
  return <span className={clsx("inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize", map[value] ?? "bg-navy-50 text-navy-700")}>{String(value ?? "").replace(/-/g, " ")}</span>;
}

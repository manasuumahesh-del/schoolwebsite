"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalendarDays, GraduationCap, Inbox, Megaphone, Users } from "lucide-react";
import { motion } from "framer-motion";
import { store } from "@/lib/data/store";
import type { AdmissionEnquiry, Announcement, SchoolEvent, Student } from "@/lib/types";
import { CLASS_OPTIONS } from "@/lib/site";
import { AdminTitle, Badge, useAdminUser } from "@/components/admin/AdminShell";
import { Counter } from "@/components/ui/Counter";

const STATUS_COLORS: Record<string, string> = {
  new: "#38bdf8", contacted: "#e3b02e", "visit-scheduled": "#a855f7", admitted: "#22A447", closed: "#94a3b8",
};
const shortClass = (c: string) => c.replace("Class ", "").replace("Pre-Nursery", "PN");

export default function Dashboard() {
  const user = useAdminUser();
  const isAdmin = user?.role === "admin";
  const [data, setData] = useState<{
    students: Student[]; teachers: number; enquiries: AdmissionEnquiry[]; events: SchoolEvent[]; announcements: Announcement[];
  } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [students, teachers, enquiries, events, announcements] = await Promise.all([
          isAdmin ? store.list<Student>("students") : Promise.resolve([] as Student[]),
          isAdmin ? store.count("teachers") : Promise.resolve(0),
          store.list<AdmissionEnquiry>("admission_enquiries", { column: "created_at", ascending: false }),
          store.list<SchoolEvent>("events", { column: "event_date" }),
          store.list<Announcement>("announcements", { column: "date", ascending: false }),
        ]);
        setData({ students, teachers, enquiries, events, announcements });
      } catch (e) {
        setError((e as Error).message);
      }
    })();
  }, [isAdmin]);

  if (error) return <p className="rounded-xl bg-red-50 p-4 text-red-700" role="alert">{error}</p>;
  if (!data)
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl bg-white ring-1 ring-slate-200" />)}
      </div>
    );

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = data.events.filter((e) => e.event_date >= today);
  const newEnq = data.enquiries.filter((e) => e.status === "new").length;
  const activeStudents = data.students.filter((s) => s.status === "active");

  const byClass = CLASS_OPTIONS.map((c) => ({
    name: shortClass(c),
    Students: activeStudents.filter((s) => s.class_name === c).length,
    Enquiries: data.enquiries.filter((e) => e.class_applying === c).length,
  }));
  const byStatus = Object.keys(STATUS_COLORS).map((s) => ({ name: s, value: data.enquiries.filter((e) => e.status === s).length })).filter((x) => x.value);

  const cards = [
    { label: "Total students", value: activeStudents.length, icon: GraduationCap, href: "/admin/students", show: isAdmin, tone: "bg-navy-800 text-white" },
    { label: "Total teachers", value: data.teachers, icon: Users, href: "/admin/teachers", show: isAdmin, tone: "bg-sky-100 text-sky-600" },
    { label: "Admission enquiries", value: data.enquiries.length, sub: `${newEnq} new`, icon: Inbox, href: "/admin/enquiries", show: true, tone: "bg-gold-100 text-gold-700" },
    { label: "Upcoming events", value: upcoming.length, icon: CalendarDays, href: "/admin/events", show: true, tone: "bg-green-100 text-green-700" },
    { label: "Announcements", value: data.announcements.filter((a) => a.published).length, icon: Megaphone, href: "/admin/announcements", show: !isAdmin, tone: "bg-purple-100 text-purple-700" },
  ].filter((c) => c.show);

  return (
    <div>
      <AdminTitle title={`Welcome${user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}`} description="Here is what is happening at school today." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Link href={c.href} className="group block rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex items-start justify-between">
                <p className="text-sm text-slate-500">{c.label}</p>
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${c.tone}`}><c.icon className="h-5 w-5" aria-hidden /></span>
              </div>
              <p className="mt-3 font-display text-4xl text-navy-900"><Counter to={c.value} duration={1} /></p>
              {c.sub && <p className="mt-1 text-xs font-semibold text-sky-600">{c.sub}</p>}
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
          <h2 className="font-display text-lg text-navy-900">{isAdmin ? "Students and enquiries by class" : "Enquiries by class"}</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byClass} margin={{ left: -20, right: 8 }}>
                <CartesianGrid vertical={false} stroke="#eef2f7" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "#f1f5f9" }} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }} />
                {isAdmin && <Bar dataKey="Students" fill="#1a3370" radius={[6, 6, 0, 0]} maxBarSize={22} />}
                <Bar dataKey="Enquiries" fill="#e3b02e" radius={[6, 6, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
          <h2 className="font-display text-lg text-navy-900">Enquiry pipeline</h2>
          {byStatus.length ? (
            <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row xl:flex-col 2xl:flex-row">
              <div className="h-52 w-52 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                      {byStatus.map((s) => <Cell key={s.name} fill={STATUS_COLORS[s.name]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="w-full space-y-2 text-sm">
                {byStatus.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 capitalize text-slate-600"><span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLORS[s.name] }} />{s.name.replace("-", " ")}</span>
                    <span className="font-semibold text-navy-900">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : <p className="mt-6 text-sm text-slate-500">No enquiries yet.</p>}
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
          <div className="flex items-center justify-between p-5">
            <h2 className="font-display text-lg text-navy-900">Recent admission enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm font-semibold text-navy-700 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500"><tr><th className="px-5 py-2.5 font-medium">Student</th><th className="px-5 py-2.5 font-medium">Class</th><th className="px-5 py-2.5 font-medium">Phone</th><th className="px-5 py-2.5 font-medium">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {data.enquiries.slice(0, 6).map((e) => (
                  <tr key={e.id}>
                    <td className="px-5 py-3"><p className="font-medium text-slate-800">{e.student_name}</p><p className="text-xs text-slate-500">{e.parent_name}</p></td>
                    <td className="px-5 py-3 text-slate-600">{e.class_applying}</td>
                    <td className="px-5 py-3"><a href={`tel:${e.phone}`} className="text-navy-700 hover:underline">{e.phone}</a></td>
                    <td className="px-5 py-3"><Badge value={e.status} /></td>
                  </tr>
                ))}
                {!data.enquiries.length && <tr><td colSpan={4} className="px-5 py-10 text-center text-slate-500">No enquiries yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <div className="space-y-6">
          <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-lg text-navy-900">Upcoming events</h2><Link href="/admin/events" className="text-sm font-semibold text-navy-700 hover:underline">Manage</Link></div>
            <ul className="space-y-3">
              {upcoming.slice(0, 4).map((e) => (
                <li key={e.id} className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-center text-[11px] font-semibold leading-tight text-navy-800">
                    {new Date(e.event_date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                  <span className="text-sm text-slate-700">{e.title}</span>
                </li>
              ))}
              {!upcoming.length && <li className="text-sm text-slate-500">No upcoming events.</li>}
            </ul>
          </section>
          <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-lg text-navy-900">Recent announcements</h2><Link href="/admin/announcements" className="text-sm font-semibold text-navy-700 hover:underline">Manage</Link></div>
            <ul className="space-y-3">
              {data.announcements.slice(0, 4).map((a) => (
                <li key={a.id} className="text-sm"><p className="font-medium text-slate-800">{a.title}</p><p className="text-xs text-slate-500">{new Date(a.date + "T00:00:00").toLocaleDateString("en-IN")} · <span className="capitalize">{a.category}</span></p></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

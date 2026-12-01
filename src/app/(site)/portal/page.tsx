import type { Metadata } from "next";
import { BookOpenCheck, CalendarClock, ClipboardList, IdCard, Megaphone, NotebookPen, UserCheck, Wallet, BarChart3, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURES } from "@/lib/features";

export const metadata: Metadata = { title: "Parent & Teacher Portal", robots: { index: false } };

const parent = [
  { icon: UserCheck, t: "Student attendance" }, { icon: NotebookPen, t: "Homework" }, { icon: BarChart3, t: "Examination results" },
  { icon: CalendarClock, t: "Timetable" }, { icon: Megaphone, t: "Announcements" }, { icon: Wallet, t: "Fee details" },
];
const teacher = [
  { icon: IdCard, t: "Teacher profile" }, { icon: ClipboardList, t: "Attendance entry" }, { icon: NotebookPen, t: "Homework management" },
  { icon: BookOpenCheck, t: "Marks entry" }, { icon: CalendarDays, t: "Class timetable" },
];

function Panel({ title, items, live }: { title: string; items: { icon: any; t: string }[]; live: boolean }) {
  return (
    <Reveal className="rounded-[28px] bg-white p-8 ring-1 ring-navy-100 md:p-10">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-3xl text-navy-900">{title}</h2>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${live ? "bg-green-100 text-green-700" : "bg-gold-100 text-gold-700"}`}>
          {live ? "Available" : "Coming soon"}
        </span>
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, t }) => (
          <li key={t} className="flex items-center gap-3 rounded-2xl bg-sky-50/70 px-4 py-3 text-navy-800">
            <Icon className="h-5 w-5 text-navy-600" aria-hidden />{t}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-navy-500">
        {live ? "Sign in with the credentials provided by the school office." : "Login details will be shared by the school office when this portal is launched."}
      </p>
    </Reveal>
  );
}

export default function PortalPage() {
  return (
    <>
      <PageHero crumb="Portal" title="Parent & teacher portals"
        intro="Secure online access to attendance, homework, results and more. These portals are being prepared and will be switched on by the school."
        image="/images/gallery/classroom-collage.jpg" />
      <section className="section bg-sky-50/50">
        <div className="container grid gap-6 lg:grid-cols-2">
          <Panel title="Parent portal" items={parent} live={FEATURES.parentPortal} />
          <Panel title="Teacher portal" items={teacher} live={FEATURES.teacherPortal} />
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { CalendarDays, Clock, MapPin, Pin } from "lucide-react";
import clsx from "clsx";
import type { Announcement, SchoolEvent } from "@/lib/types";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const catStyle: Record<string, string> = {
  admission: "bg-gold-100 text-gold-700",
  exam: "bg-sky-100 text-sky-600",
  holiday: "bg-green-100 text-green-700",
  activity: "bg-purple-100 text-purple-700",
  general: "bg-navy-50 text-navy-700",
  cultural: "bg-purple-100 text-purple-700",
  sports: "bg-orange-100 text-orange-700",
  academic: "bg-sky-100 text-sky-600",
  meeting: "bg-navy-50 text-navy-700",
  trip: "bg-green-100 text-green-700",
};
const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function fmtDate(d: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", opts);
}
export function fmtTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

export function AnnouncementList({ items }: { items: Announcement[] }) {
  if (!items.length) return <p className="text-navy-500">No announcements right now.</p>;
  return (
    <Stagger className="divide-y divide-navy-100">
      {items.map((a) => (
        <StaggerItem key={a.id} className="group py-5 first:pt-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={clsx("rounded-full px-2.5 py-1 font-semibold", catStyle[a.category])}>{label(a.category)}</span>
            <time className="text-navy-500" dateTime={a.date}>{fmtDate(a.date)}</time>
            {a.pinned && <span className="flex items-center gap-1 text-gold-600"><Pin className="h-3 w-3" aria-hidden />Pinned</span>}
          </div>
          <h3 className="mt-2 font-display text-xl text-navy-900 transition-colors group-hover:text-navy-600">{a.title}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-navy-700/80">{a.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function EventList({ items }: { items: SchoolEvent[] }) {
  if (!items.length) return <p className="text-navy-500">No upcoming events scheduled.</p>;
  return (
    <Stagger className="space-y-4">
      {items.map((e) => (
        <StaggerItem key={e.id}>
          <article className="group flex gap-5 rounded-2xl bg-white p-5 ring-1 ring-navy-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
            <div className="flex h-[74px] w-[70px] shrink-0 flex-col items-center justify-center rounded-xl bg-navy-900 text-white transition-colors group-hover:bg-gold-400 group-hover:text-navy-950">
              <span className="text-xs font-medium opacity-80">{fmtDate(e.event_date, { month: "short" })}</span>
              <span className="font-display text-3xl leading-none">{fmtDate(e.event_date, { day: "numeric" })}</span>
            </div>
            <div className="min-w-0">
              <span className={clsx("rounded-full px-2.5 py-0.5 text-xs font-semibold", catStyle[e.category])}>{label(e.category)}</span>
              <h3 className="mt-1.5 font-display text-lg leading-snug text-navy-900">{e.title}</h3>
              <p className="mt-1 text-sm text-navy-700/80">{e.description}</p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-500">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" aria-hidden />{fmtDate(e.event_date, { weekday: "long" })}</span>
                {e.start_time && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{fmtTime(e.start_time)}</span>}
                {e.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{e.location}</span>}
              </p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function NewsEventsSection({ announcements, events }: { announcements: Announcement[]; events: SchoolEvent[] }) {
  return (
    <section className="section">
      <div className="container grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl text-navy-900">Latest announcements</h2>
            <Link href="/news-events" className="shrink-0 text-sm font-semibold text-navy-700 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-navy-950">View all</Link>
          </div>
          <AnnouncementList items={announcements} />
        </div>
        <div className="rounded-[32px] bg-sky-50/80 p-6 md:p-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl text-navy-900">Upcoming events</h2>
            <Link href="/news-events#events" className="shrink-0 text-sm font-semibold text-navy-700 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-navy-950">Full calendar</Link>
          </div>
          <EventList items={events} />
        </div>
      </div>
    </section>
  );
}

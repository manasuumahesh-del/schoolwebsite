import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SCHOOL } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <iframe
      title="Map showing Shanthinikethana Vidya Mandir"
      src={`https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&output=embed`}
      className={`h-full min-h-[320px] w-full border-0 ${className}`}
      loading="lazy" referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export function ContactCards({ email }: { email: string }) {
  const items = [
    { icon: MapPin, title: "Address", lines: [`${SCHOOL.address.line1},`, `${SCHOOL.address.line2},`, `${SCHOOL.address.city} – ${SCHOOL.address.pin}`] },
    { icon: Phone, title: "Phone", lines: SCHOOL.phones, hrefs: SCHOOL.phoneLinks.map((p) => `tel:${p}`) },
    { icon: Mail, title: "Email", lines: [email], hrefs: [`mailto:${email}`] },
    { icon: Clock, title: "Office hours", lines: [SCHOOL.hours, "Sunday closed"] },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(({ icon: Icon, title, lines, hrefs }) => (
        <div key={title} className="rounded-2xl bg-white p-6 ring-1 ring-navy-100">
          <Icon className="h-6 w-6 text-gold-500" aria-hidden />
          <p className="mt-4 font-semibold text-navy-900">{title}</p>
          <div className="mt-1 text-sm leading-relaxed text-navy-700/80">
            {lines.map((l, i) => hrefs?.[i] ? <a key={l} href={hrefs[i]} className="block break-all hover:text-navy-950">{l}</a> : <p key={l}>{l}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ContactSection({ email }: { email: string }) {
  return (
    <section className="section bg-sky-50/60">
      <div className="container grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-[15px] font-semibold text-gold-600">Contact information</p>
          <h2 className="mt-3 font-display text-4xl text-navy-900 md:text-5xl">Come and see us at Bagalagunte</h2>
          <p className="lede mt-5">Campus visits are welcome on working days. Call ahead and our office will show you around the classrooms and labs.</p>
          <div className="mt-8"><ContactCards email={email} /></div>
        </Reveal>
        <Reveal delay={0.1} className="overflow-hidden rounded-[28px] ring-1 ring-navy-100 shadow-soft">
          <MapEmbed />
        </Reveal>
      </div>
    </section>
  );
}

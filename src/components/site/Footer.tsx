import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { NAV, SCHOOL } from "@/lib/site";
import { CrestRule } from "@/components/ui/SectionHeading";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

export function Footer({ email }: { email: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="pointer-events-none absolute -right-10 bottom-0 select-none font-kannada text-[9rem] leading-none text-white/[0.035] md:text-[14rem]" aria-hidden>
        {SCHOOL.kannadaName.split(" ")[0]}
      </div>
      <div className="container relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="" width={64} height={64} className="h-16 w-16 rounded-full ring-2 ring-gold-400/60" />
            <div>
              <p className="font-display text-xl text-white">{SCHOOL.name}</p>
              <p className="font-kannada text-sm text-gold-300">{SCHOOL.kannadaName}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200/80">
            Run by the {SCHOOL.society}. {SCHOOL.recognition}. {SCHOOL.levels} — Pre-Nursery to Class 10.
          </p>
          <p className="mt-4 font-display text-lg italic text-gold-300">“{SCHOOL.motto}”</p>
          <div className="mt-6 flex gap-3">
            {[
              { href: SCHOOL.social.facebook, Icon: FacebookIcon, label: "Facebook" },
              { href: SCHOOL.social.instagram, Icon: InstagramIcon, label: "Instagram" },
              { href: SCHOOL.social.youtube, Icon: YoutubeIcon, label: "YouTube" },
            ].map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-gold-400 hover:text-navy-950">
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Explore</h3>
          <CrestRule className="mt-3 !w-10" />
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-navy-200/80 transition hover:text-gold-300">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">For parents</h3>
          <CrestRule className="mt-3 !w-10" />
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><Link href="/admissions#procedure" className="text-navy-200/80 hover:text-gold-300">Admission procedure</Link></li>
            <li><Link href="/admissions#documents" className="text-navy-200/80 hover:text-gold-300">Required documents</Link></li>
            <li><Link href="/academics#calendar" className="text-navy-200/80 hover:text-gold-300">Academic calendar</Link></li>
            <li><Link href="/news-events" className="text-navy-200/80 hover:text-gold-300">Circulars & notices</Link></li>
            <li><Link href="/portal" className="text-navy-200/80 hover:text-gold-300">Parent & teacher portal</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Visit us</h3>
          <CrestRule className="mt-3 !w-10" />
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <span className="text-navy-200/80">
                {SCHOOL.address.line1},<br />{SCHOOL.address.line2},<br />{SCHOOL.address.city} – {SCHOOL.address.pin}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <span className="flex flex-col">
                {SCHOOL.phones.map((p, i) => (
                  <a key={p} href={`tel:${SCHOOL.phoneLinks[i]}`} className="text-navy-200/80 hover:text-gold-300">{p}</a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={`mailto:${email}`} className="break-all text-navy-200/80 hover:text-gold-300">{email}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <span className="text-navy-200/80">{SCHOOL.hours}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-navy-300 md:flex-row">
          <p>© {year} {SCHOOL.name}, {SCHOOL.society}. All rights reserved.</p>
          <p>{SCHOOL.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

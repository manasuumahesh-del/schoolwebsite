import Link from "next/link";
import { Megaphone, Phone } from "lucide-react";
import { SCHOOL } from "@/lib/site";

export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="relative z-50 bg-navy-950 text-[13px] text-navy-100">
      <div className="container flex h-10 items-center justify-between gap-4">
        <Link href="/admissions" className="flex min-w-0 items-center gap-2 hover:text-gold-300 transition-colors">
          <Megaphone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden />
          <span className="truncate">{text}</span>
        </Link>
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a href={`tel:${SCHOOL.phoneLinks[0]}`} className="flex items-center gap-1.5 hover:text-gold-300">
            <Phone className="h-3.5 w-3.5" aria-hidden /> {SCHOOL.phones[0]}
          </a>
          <Link href="/admin/login" className="text-navy-300 hover:text-white">Staff login</Link>
        </div>
      </div>
    </div>
  );
}

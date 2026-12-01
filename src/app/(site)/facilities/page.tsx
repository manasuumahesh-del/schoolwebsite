import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import { Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CrestRule } from "@/components/ui/SectionHeading";
import { facilities } from "@/lib/data/facilities";

export const metadata: Metadata = {
  title: "School Facilities",
  description: "Smart classrooms, science and computer labs, library, playground, transport, sports, yoga, CCTV security and extracurricular activities at Shanthinikethana Vidya Mandir.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero crumb="Facilities" title="A campus built for curious minds"
        intro="Clean, cheerful and secure — every space on our campus is designed to help children learn, play and grow."
        image="/images/gallery/computer-lab.jpg" />

      <nav aria-label="Facilities" className="sticky top-[76px] z-30 border-b border-navy-100 bg-white/90 backdrop-blur md:top-[84px]">
        <ul className="no-scrollbar container flex gap-1 overflow-x-auto py-3">
          {facilities.map((f) => (
            <li key={f.slug}>
              <a href={`#${f.slug}`} className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-navy-700 transition hover:bg-navy-50 hover:text-navy-950">
                <f.icon className="h-4 w-4 text-gold-500" aria-hidden />{f.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-12 md:py-20">
        {facilities.map((f, i) => (
          <section key={f.slug} id={f.slug} className="py-10 md:py-14">
            <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={clsx("relative aspect-[4/3] overflow-hidden rounded-[28px]", i % 2 && "lg:order-2")}>
                {f.image ? (
                  <Image src={f.image} alt={f.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] hover:scale-105" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
                    <f.icon className="h-28 w-28 text-gold-400" strokeWidth={1} aria-hidden />
                  </div>
                )}
              </Reveal>
              <Reveal delay={0.1}>
                <f.icon className="h-9 w-9 text-gold-500" strokeWidth={1.5} aria-hidden />
                <h2 className="mt-4 font-display text-4xl text-navy-900">{f.title}</h2>
                <CrestRule className="mt-4" />
                <p className="lede mt-6">{f.body}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[15px] text-navy-800">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-crest-leaf/10"><Check className="h-3.5 w-3.5 text-crest-leaf" aria-hidden /></span>{p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

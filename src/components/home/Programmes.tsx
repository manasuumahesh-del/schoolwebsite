import Image from "next/image";
import Link from "next/link";
import type { Program } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** The four stages are a real sequence (age progression), so they are numbered. */
export function Programmes({ programs, full = false }: { programs: Program[]; full?: boolean }) {
  return (
    <section className="section bg-sky-50/60" id="programmes">
      <div className="container">
        <SectionHeading kicker="Academic programmes" title="One journey, from first steps to SSLC"
          intro="Each stage builds on the last, so children move up with confidence and familiar faces around them." />
        <Stagger className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-crest-saffron via-gold-400 to-crest-leaf xl:block" aria-hidden />
          {programs.map((p, i) => (
            <StaggerItem key={p.id} className="relative">
              <div className="relative z-10 mb-6 grid h-[68px] w-[68px] place-items-center rounded-full bg-white font-display text-2xl text-navy-900 shadow-soft ring-4 ring-sky-50">
                {i + 1}
              </div>
              <article className="group card h-full overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                {p.image && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-sm font-semibold text-gold-600">{p.classes}</p>
                  <h3 className="mt-1 font-display text-2xl text-navy-900">{p.title}</h3>
                  <p className="mt-1 text-sm text-navy-500">Age {p.age_group}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-navy-700/80">{p.description}</p>
                  {full && p.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm text-navy-800">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        {!full && (
          <div className="mt-12 text-center">
            <Link href="/academics" className="btn-outline">See curriculum & methodology</Link>
          </div>
        )}
      </div>
    </section>
  );
}

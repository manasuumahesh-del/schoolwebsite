import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SCHOOL } from "@/lib/site";

export function AboutPreview({ title, body }: { title: string; body: string }) {
  return (
    <section className="section overflow-hidden">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Reveal className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-[28px] shadow-soft">
            <Image src="/images/gallery/montessori.jpg" alt="Children working with Montessori materials" fill sizes="(min-width:1024px) 40vw, 80vw" className="object-cover transition-transform duration-[1.2s] hover:scale-105" />
          </Reveal>
          <Reveal delay={0.15} className="absolute -bottom-6 right-0 aspect-square w-[52%] overflow-hidden rounded-[28px] border-8 border-white shadow-soft">
            <Image src="/images/gallery/science-lab.jpg" alt="Students in the science laboratory" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] hover:scale-105" />
          </Reveal>
          <Reveal delay={0.3} className="absolute -left-2 top-8 hidden sm:block">
            <Image src="/images/nurturing-values.png" alt="Nurturing values, building brighter futures" width={130} height={130} className="h-28 w-28 drop-shadow-xl md:h-32 md:w-32" />
          </Reveal>
        </div>
        <div>
          <SectionHeading kicker="About our school" title={title} />
          <Reveal delay={0.1}>
            <p className="lede">{body}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Govt. recognised", SCHOOL.recognition],
                ["Pre-Nursery to Class 10", "One campus for every stage"],
                ["Small classes", "Individual attention for each child"],
                ["Values first", "Yoga, meditation & shloka recitation"],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-gold-400 pl-4">
                  <p className="font-semibold text-navy-900">{t}</p>
                  <p className="text-sm text-navy-600">{d}</p>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-navy mt-10">Read our story</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

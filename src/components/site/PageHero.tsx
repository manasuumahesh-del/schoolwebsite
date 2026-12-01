import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CrestRule } from "@/components/ui/SectionHeading";

export function PageHero({ title, intro, image, crumb }: { title: string; intro: string; image: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-24 md:pb-24 md:pt-32">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
      <div className="container">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-navy-200/70">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-gold-300">{crumb}</span>
        </nav>
        <Reveal>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-white md:text-6xl text-balance">{title}</h1>
          <CrestRule className="mt-6" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100/80">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

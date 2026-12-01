import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CrestRule } from "@/components/ui/SectionHeading";

export function PrincipalMessage({ name, title, message, id }: { name: string; title: string; message: string; id?: string }) {
  return (
    <section className="section bg-gradient-to-b from-white to-sky-50/70" id={id}>
      <div className="container grid items-center gap-12 lg:grid-cols-[0.8fr_1.6fr]">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-navy-900">
            <Image src="/images/gallery/parents-meet.jpg" alt="Teachers and parents at a school meeting" fill sizes="400px" className="object-cover opacity-90" />
          </div>
          <div className="absolute -bottom-5 -right-5 rounded-2xl bg-gold-400 px-5 py-4 text-navy-950 shadow-glow">
            <p className="font-display text-lg leading-tight">Knowledge</p>
            <p className="text-sm font-medium">is power</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[15px] font-semibold text-gold-600">Principal&apos;s message</p>
          <Quote className="mt-4 h-10 w-10 text-sky-400" aria-hidden />
          <blockquote className="mt-4 font-display text-2xl leading-[1.45] text-navy-900 md:text-[1.9rem]">
            {message}
          </blockquote>
          <CrestRule className="mt-8" />
          <p className="mt-4 font-semibold text-navy-900">{name}</p>
          <p className="text-sm text-navy-500">{title}</p>
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { facilities } from "@/lib/data/facilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function FacilitiesPreview() {
  const pick = ["smart-classrooms", "science-labs", "computer-lab", "sports", "safety", "extracurricular"]
    .map((s) => facilities.find((f) => f.slug === s)!);
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading kicker="School facilities" title="Spaces that make learning real" />
          <Link href="/facilities" className="btn-outline mb-12 self-start md:mb-16 md:self-auto">All facilities</Link>
        </div>
        <Stagger className="grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {pick.map((f, i) => (
            <StaggerItem key={f.slug}
              className={clsx("group relative overflow-hidden rounded-3xl bg-navy-900",
                i === 0 && "md:col-span-2 md:row-span-2", i >= 3 && "md:col-span-2")}>
              {f.image && (
                <Image src={f.image} alt={f.title} fill sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <f.icon className="mb-3 h-6 w-6 text-gold-300" aria-hidden />
                <h3 className="font-display text-2xl text-white">{f.title}</h3>
                <p className="mt-1 max-h-0 overflow-hidden text-sm text-navy-100/90 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100">
                  {f.short}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

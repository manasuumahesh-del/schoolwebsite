import { Award, BookOpenCheck, FlaskConical, Medal, Music } from "lucide-react";
import type { Achievement } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const icons: Record<string, typeof Award> = { Academics: BookOpenCheck, Science: FlaskConical, Sports: Medal, Cultural: Music };

export function Achievements({ items }: { items: Achievement[] }) {
  return (
    <section className="section bg-navy-50/60">
      <div className="container">
        <SectionHeading kicker="Student achievements" title="Proud moments, earned by our children" align="center" />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 8).map((a) => {
            const Icon = icons[a.category] ?? Award;
            return (
              <StaggerItem key={a.id}>
                <article className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-navy-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <span className="absolute right-5 top-4 font-display text-5xl text-navy-50 transition-colors group-hover:text-gold-100" aria-hidden>{a.year}</span>
                  <Icon className="relative h-9 w-9 text-gold-500" strokeWidth={1.5} aria-hidden />
                  <h3 className="relative mt-6 font-display text-xl leading-snug text-navy-900">{a.title}</h3>
                  <p className="relative mt-1 text-sm font-semibold text-sky-600">{a.student_name}</p>
                  <p className="relative mt-3 text-sm leading-relaxed text-navy-700/80">{a.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

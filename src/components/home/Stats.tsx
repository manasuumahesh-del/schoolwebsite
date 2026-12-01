import { Counter } from "@/components/ui/Counter";

export function Stats({ students, teachers, years, results }: { students: number; teachers: number; years: number; results: number }) {
  const items = [
    { n: students, s: "+", label: "Happy students" },
    { n: teachers, s: "+", label: "Dedicated teachers & staff" },
    { n: years, s: "+", label: "Years of trust in Bagalagunte" },
    { n: results, s: "%", label: "SSLC pass results" },
  ];
  return (
    <section aria-label="School at a glance" className="relative z-10 -mt-px bg-navy-950">
      <div className="container">
        <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {items.map((it, i) => (
            <div key={it.label} className={`px-2 py-10 md:px-8 ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 ? "border-l border-white/10 lg:border-l" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""}`}>
              <dt className="order-2 mt-2 text-sm text-navy-200/75">{it.label}</dt>
              <dd className="font-display text-4xl font-medium text-gold-300 md:text-5xl">
                <Counter to={it.n} suffix={it.s} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

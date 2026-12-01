"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { CrestRule } from "@/components/ui/SectionHeading";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || items.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [paused, items.length]);
  if (!items.length) return null;
  const t = items[i];
  return (
    <section className="section relative overflow-hidden bg-navy-900 text-white"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pointer-events-none absolute -left-20 top-0 font-display text-[22rem] leading-none text-white/[0.04]" aria-hidden>“</div>
      <div className="container relative max-w-4xl text-center">
        <p className="text-[15px] font-semibold text-gold-300">What parents say</p>
        <CrestRule className="mx-auto mt-4" />
        <div className="relative mt-10 min-h-[260px] md:min-h-[220px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
              <div className="flex justify-center gap-1" aria-label={`${t.rating} out of 5`}>
                {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden />)}
              </div>
              <blockquote className="mt-6 font-display text-2xl leading-relaxed md:text-3xl">“{t.quote}”</blockquote>
              <figcaption className="mt-8">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-navy-200/70">{t.relation}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-4">
          <button onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/20 hover:bg-white/10" aria-label="Previous testimonial">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((x, k) => (
              <button key={x.id} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`}
                className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-gold-400" : "w-2 bg-white/30 hover:bg-white/50"}`} />
            ))}
          </div>
          <button onClick={() => setI((i + 1) % items.length)} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/20 hover:bg-white/10" aria-label="Next testimonial">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

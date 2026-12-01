"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin, PhoneCall } from "lucide-react";
import { SCHOOL } from "@/lib/site";

export function Hero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const kn = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = title.split(" ");
  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-950 pb-16 pt-32 md:items-center md:pb-24">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <Image src="/images/gallery/campus-assembly.jpg" alt="Students of Shanthinikethana Vidya Mandir at morning assembly"
          fill priority sizes="100vw" className="scale-110 object-cover object-[50%_40%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-900/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />

      {/* The school's Kannada name, set as a large typographic layer */}
      <motion.p style={{ y: kn }} aria-hidden
        className="pointer-events-none absolute -right-4 top-28 -z-10 hidden select-none whitespace-nowrap font-kannada text-[11vw] font-semibold leading-none text-white/[0.07] md:block">
        {SCHOOL.kannadaName.split(" ")[0]}
      </motion.p>

      <motion.div style={{ opacity: fade }} className="container">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-gold-200 ring-1 ring-white/15 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-crest-leaf" aria-hidden />
            {eyebrow}
          </motion.p>

          <h1 className="mt-7 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl lg:text-[5.2rem]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span className="inline-block"
                  initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }}
                  transition={{ delay: 0.35 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-6 max-w-[56ch] text-lg leading-relaxed text-navy-100/85 md:text-xl">
            {subtitle}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.6 }}
            className="mt-9 flex flex-wrap gap-3">
            <Link href="/admissions#enquiry" className="btn-gold">Send admission enquiry</Link>
            <Link href="/about" className="btn-ghost">Discover our school</Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}
            className="mt-12 flex flex-col gap-3 text-sm text-navy-100/80 sm:flex-row sm:gap-8">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold-400" aria-hidden /> MEI Layout, Bagalagunte, Bengaluru</span>
            <a href={`tel:${SCHOOL.phoneLinks[0]}`} className="flex items-center gap-2 hover:text-white"><PhoneCall className="h-4 w-4 text-gold-400" aria-hidden /> {SCHOOL.phones[0]}</a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden>
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-2 w-1 rounded-full bg-gold-300" />
        </div>
      </motion.div>
    </section>
  );
}

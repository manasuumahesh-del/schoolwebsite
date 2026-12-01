import type { Metadata } from "next";
import Image from "next/image";
import { BookHeart, Eye, HandHeart, Lightbulb, Scale, ShieldCheck, Sprout, Target, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { PrincipalMessage } from "@/components/home/PrincipalMessage";
import { SectionHeading, CrestRule } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { getContent } from "@/lib/data/public";
import { SCHOOL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our School",
  description: "History, vision, mission, core values and teaching philosophy of Shanthinikethana Vidya Mandir, Bagalagunte, Bengaluru.",
};
export const revalidate = 60;

const values = [
  { icon: BookHeart, title: "Respect", body: "For teachers, parents, elders, classmates and our shared culture." },
  { icon: Scale, title: "Integrity", body: "Being honest and fair, even when no one is watching." },
  { icon: Lightbulb, title: "Curiosity", body: "Asking questions and finding answers through experience." },
  { icon: HandHeart, title: "Compassion", body: "Kindness towards others and care for the environment." },
  { icon: ShieldCheck, title: "Discipline", body: "Good habits, punctuality and responsibility for one's work." },
  { icon: Users, title: "Togetherness", body: "Home and school working as one team for every child." },
];

const philosophy = [
  { title: "Learn by doing", body: "Montessori materials, lab practicals, projects and field trips turn lessons into experiences children remember." },
  { title: "Every child is known", body: "Limited class strength lets teachers notice strengths early and support gaps before they grow." },
  { title: "See it, then understand it", body: "Smart-class visuals and models make abstract ideas concrete before moving to practice." },
  { title: "Mind, body and values", body: "Yoga, meditation, shloka recitation and sports sit alongside academics in the weekly timetable." },
];

export default async function AboutPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="About" title="Rooted in values, growing with every child"
        intro={`${SCHOOL.name} is run by the ${SCHOOL.society} and is ${SCHOOL.recognition.toLowerCase()}.`}
        image="/images/gallery/gate-wide.jpg" />

      <section id="introduction" className="section">
        <div className="container grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading kicker="School introduction" title={c.intro_title} />
            <Reveal><p className="lede">{c.intro_body}</p></Reveal>
            <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-6">
              <Image src="/images/logo.png" alt="School crest" width={88} height={88} className="h-20 w-20 rounded-full ring-2 ring-gold-400" />
              <div>
                <p className="font-kannada text-xl text-navy-900">{SCHOOL.kannadaName}</p>
                <p className="mt-1 font-display text-lg italic text-gold-600">“{SCHOOL.motto}”</p>
              </div>
            </Reveal>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-soft">
            <Image src="/images/gallery/campus-assembly.jpg" alt="Students gathered on the school campus" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section id="vision" className="section bg-navy-950 text-white">
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, title: "Our vision", text: c.vision },
            { icon: Target, title: "Our mission", text: c.mission },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="rounded-[28px] bg-white/[0.04] p-8 ring-1 ring-white/10 md:p-12">
              <Icon className="h-10 w-10 text-gold-400" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 font-display text-3xl">{title}</h2>
              <CrestRule className="mt-4" />
              <p className="mt-6 text-lg leading-relaxed text-navy-100/85">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="history" className="section">
        <div className="container grid gap-14 lg:grid-cols-2">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading kicker="Our history" title="From a small pre-primary to a full high school" />
            <Reveal><p className="lede">{c.history}</p></Reveal>
          </div>
          <div role="list" className="relative space-y-10 border-l-2 border-navy-100 pl-8">
            {[
              ["The beginning", "Pre-primary classes start in MEI Layout with a handful of children and a few dedicated teachers."],
              ["Primary school", "Classes 1 to 5 are added as families ask for continuity for their children."],
              ["Recognition", "The school is recognised by the Government of Karnataka."],
              ["High school", "Classes 6 to 10 begin; the first SSLC batch graduates."],
              ["Today", "Smart classrooms, science and computer labs, Montessori pre-primary and CCTV-secured campus."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <div role="listitem" className="relative">
                  <span className="absolute -left-[42px] top-1 grid h-5 w-5 place-items-center rounded-full bg-white ring-2 ring-gold-400">
                    <span className="h-2 w-2 rounded-full bg-navy-800" />
                  </span>
                  <h3 className="font-display text-xl text-navy-900">{t}</h3>
                  <p className="mt-1 text-navy-700/80">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="values" className="section bg-sky-50/70">
        <div className="container">
          <SectionHeading kicker="Core values" title="Nurturing values, building brighter futures" align="center" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="rounded-3xl bg-white p-8 ring-1 ring-navy-100">
                <Icon className="h-8 w-8 text-crest-leaf" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 font-display text-2xl text-navy-900">{title}</h3>
                <p className="mt-2 text-navy-700/80">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <div id="messages">
        <PrincipalMessage name={c.principal_name} title={c.principal_title} message={c.principal_message} />
        <section className="section bg-navy-50/50">
          <div className="container grid items-center gap-12 lg:grid-cols-[1.6fr_0.8fr]">
            <Reveal>
              <p className="text-[15px] font-semibold text-gold-600">Management&apos;s message</p>
              <p className="mt-6 font-display text-2xl leading-[1.5] text-navy-900 md:text-[1.75rem]">{c.management_message}</p>
              <CrestRule className="mt-8" />
              <p className="mt-4 font-semibold text-navy-900">{c.management_name}</p>
              <p className="text-sm text-navy-500">{c.management_title}</p>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto">
              <Image src="/images/nurturing-values.png" alt="Nurturing values, building brighter futures emblem" width={300} height={300} className="h-64 w-64 drop-shadow-2xl" />
            </Reveal>
          </div>
        </section>
      </div>

      <section id="philosophy" className="section">
        <div className="container">
          <SectionHeading kicker="Our teaching philosophy" title="How children learn here"
            intro="We believe children learn best when they are seen, involved and confident. Four ideas guide our classrooms." />
          <Stagger className="grid gap-px overflow-hidden rounded-3xl bg-navy-100 md:grid-cols-2">
            {philosophy.map((p) => (
              <StaggerItem key={p.title} className="bg-white p-8 md:p-10">
                <Sprout className="h-7 w-7 text-gold-500" aria-hidden />
                <h3 className="mt-4 font-display text-2xl text-navy-900">{p.title}</h3>
                <p className="mt-2 text-navy-700/80">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

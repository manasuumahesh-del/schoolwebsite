import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, ClipboardCheck, FileBarChart, Languages, Microscope, MonitorPlay, PenLine, Presentation, Puzzle, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Programmes } from "@/components/home/Programmes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { getPrograms } from "@/lib/data/public";
import { academicCalendar } from "@/lib/data/sample";

export const metadata: Metadata = {
  title: "Academics",
  description: "Pre-primary, primary, middle and high school (SSLC) programmes, curriculum, teaching methodology, academic calendar and examination system at Shanthinikethana Vidya Mandir.",
};
export const revalidate = 60;

const subjects = [
  { stage: "Pre-Primary", list: ["English (phonics, rhymes)", "Kannada & Hindi readiness", "Number work", "General awareness", "Art, craft & music", "Montessori & sensorial"] },
  { stage: "Primary (1 – 5)", list: ["English", "Kannada", "Hindi", "Mathematics", "Environmental Studies", "Computer basics", "Value education", "Art & PE"] },
  { stage: "Middle (6 – 8)", list: ["English", "Kannada", "Hindi", "Mathematics", "Science", "Social Science", "Computer Science", "Yoga & PE"] },
  { stage: "High school (9 – 10)", list: ["English", "Kannada", "Hindi", "Mathematics", "Science", "Social Science", "SSLC board preparation", "Career guidance"] },
];

const methods = [
  { icon: MonitorPlay, title: "Smart-class explanations", body: "Visual lessons on digital boards for clearer understanding." },
  { icon: Puzzle, title: "Activity-based learning", body: "Games, models and manipulatives, especially in the early years." },
  { icon: Microscope, title: "Laboratory practicals", body: "Regular hands-on experiments in science and computers." },
  { icon: Presentation, title: "Projects & presentations", body: "Group projects that build research and speaking skills." },
  { icon: Languages, title: "Language development", body: "Reading periods, spoken English, Kannada and Hindi practice." },
  { icon: Users, title: "Remedial support", body: "Extra attention for children who need help to catch up." },
];

const exams = [
  { icon: PenLine, title: "Formative assessments (FA)", body: "Continuous assessment through class tests, assignments, projects, oral work and activities — four FAs across the year." },
  { icon: ClipboardCheck, title: "Summative assessments (SA)", body: "Two term-end written examinations (SA-1 in September/October, SA-2 in March) covering the term's syllabus." },
  { icon: FileBarChart, title: "Report cards & PTMs", body: "Detailed progress reports after each term, discussed one-to-one with parents at parent–teacher meetings." },
  { icon: BookOpen, title: "SSLC preparation", body: "For Class 10: weekly unit tests, preparatory exams on the board pattern, revision timetables and special Saturday classes." },
];

export default async function AcademicsPage() {
  const programs = await getPrograms();
  return (
    <>
      <PageHero crumb="Academics" title="Strong foundations at every stage"
        intro="From Montessori-inspired pre-primary to focused SSLC preparation, our academic programme follows the Karnataka State syllabus with plenty of hands-on learning."
        image="/images/gallery/science-lab.jpg" />

      <Programmes programs={programs} full />

      <section id="curriculum" className="section">
        <div className="container">
          <SectionHeading kicker="Curriculum information" title="Karnataka State syllabus, taught with care"
            intro="We follow the Karnataka State Board (DSERT / KSEAB) curriculum with English as the medium of instruction, Kannada as a compulsory language and Hindi as the third language." />
          <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {subjects.map((s) => (
              <StaggerItem key={s.stage} className="rounded-3xl bg-white p-7 ring-1 ring-navy-100">
                <h3 className="font-display text-xl text-navy-900">{s.stage}</h3>
                <ul className="mt-5 space-y-2.5 text-[15px] text-navy-700">
                  {s.list.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />{x}</li>)}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="methodology" className="section bg-navy-950 text-white">
        <div className="container grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading tone="dark" kicker="Teaching methodology" title="Understand first, then practise"
              intro="Teachers combine explanation, demonstration and practice so every concept is understood — not just memorised." />
            <Reveal className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image src="/images/gallery/computer-lab.jpg" alt="Students in the computer lab" fill sizes="40vw" className="object-cover" />
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {methods.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.07]">
                <Icon className="h-7 w-7 text-gold-400" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-4 font-display text-xl">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-200/75">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="calendar" className="section">
        <div className="container">
          <SectionHeading kicker="Academic calendar 2026-27" title="The school year at a glance"
            intro="Exact dates are shared through circulars and the News & Events page." />
          <div className="grid gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {academicCalendar.map((m, i) => (
              <Reveal key={m.month} delay={(i % 3) * 0.05}>
                <div className="flex gap-5 border-t border-navy-100 py-6">
                  <span className="w-28 shrink-0 font-display text-lg text-gold-600">{m.month}</span>
                  <ul className="space-y-1 text-[15px] text-navy-800">{m.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="examinations" className="section bg-sky-50/70">
        <div className="container">
          <SectionHeading kicker="Examination system" title="Continuous and comprehensive evaluation"
            intro="Assessment follows the CCE pattern prescribed by the Karnataka State Board, balancing continuous assessment with term-end examinations." />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {exams.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="flex gap-5 rounded-3xl bg-white p-7 ring-1 ring-navy-100">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-300"><Icon className="h-6 w-6" aria-hidden /></span>
                <div>
                  <h3 className="font-display text-xl text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-navy-700/80">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

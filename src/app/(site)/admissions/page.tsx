import type { Metadata } from "next";
import Image from "next/image";
import { FileCheck2, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { getContent } from "@/lib/data/public";
import { SCHOOL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions 2026-27",
  description: "Admissions open for Pre-Nursery, LKG, UKG and Classes 1 to 10 at Shanthinikethana Vidya Mandir, Bagalagunte. Eligibility, procedure, documents and online enquiry form.",
};
export const revalidate = 60;

const steps = [
  { title: "Send an enquiry", body: "Fill the online form below or call the school office." },
  { title: "Visit the campus", body: "Meet the principal, see classrooms and labs, and collect the application form." },
  { title: "Submit the application", body: "Return the completed form with the required documents." },
  { title: "Interaction", body: "A friendly interaction with the child (and a simple assessment for Class 2 and above)." },
  { title: "Confirm admission", body: "Pay the admission fee to confirm the seat and receive the welcome kit." },
];

const eligibility = [
  ["Pre-Nursery", "2 years 6 months"],
  ["LKG", "3 years 6 months"],
  ["UKG", "4 years 6 months"],
  ["Class 1", "5 years 10 months (as per Govt. of Karnataka norms)"],
  ["Classes 2 – 9", "Pass certificate / report card of the previous class"],
  ["Class 10", "Subject to seat availability and board registration rules"],
];

const documents = [
  "Birth certificate (original + photocopy)",
  "Aadhaar card of the child and parents",
  "4 recent passport-size photographs of the child",
  "Transfer certificate (TC) from the previous school — Class 2 onwards",
  "Previous year's report card / marks card",
  "SATS / Student ID number (for students from Karnataka schools)",
  "Caste and income certificate (if applicable)",
  "Address proof (utility bill / rental agreement)",
];

export default async function AdmissionsPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="Admissions" title="Admissions open for 2026-27"
        intro={c.admission_note} image="/images/gallery/admission-neon.jpg" />

      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading kicker="Admission information" title="Join the Shanthinikethana family"
              intro="We welcome children from Pre-Nursery to Class 10. Admissions are granted on a first-come, first-served basis, subject to seat availability and age criteria. Class sizes are deliberately kept small." />
            <Reveal className="flex flex-wrap gap-3">
              <a href="#enquiry" className="btn-gold">Fill the enquiry form</a>
              <a href={`tel:${SCHOOL.phoneLinks[0]}`} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />{SCHOOL.phones[0]}</a>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl shadow-soft ring-1 ring-navy-100">
            <Image src="/images/gallery/admission-poster-2026.jpg" alt="Admission open poster for academic year 2026-27" width={1600} height={900} className="h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section id="procedure" className="section bg-navy-950 text-white">
        <div className="container">
          <SectionHeading tone="dark" kicker="Admission procedure" title="Five simple steps" />
          <Stagger className="grid gap-4 md:grid-cols-5">
            {steps.map((s, i) => (
              <StaggerItem key={s.title} className="relative rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <span className="font-display text-5xl text-gold-400">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200/75">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-14 lg:grid-cols-2">
          <div id="eligibility">
            <SectionHeading kicker="Eligibility criteria" title="Age as on 1 June 2026" />
            <Reveal>
              <table className="w-full text-left text-[15px]">
                <thead><tr className="border-b-2 border-navy-900 text-sm text-navy-500"><th className="py-3 font-medium">Class</th><th className="py-3 font-medium">Minimum requirement</th></tr></thead>
                <tbody>
                  {eligibility.map(([k, v]) => (
                    <tr key={k} className="border-b border-navy-100">
                      <td className="py-4 pr-4 font-semibold text-navy-900">{k}</td>
                      <td className="py-4 text-navy-700">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm text-navy-500">Age criteria follow the latest Government of Karnataka notification and may be revised.</p>
            </Reveal>
          </div>
          <div id="documents">
            <SectionHeading kicker="Required documents" title="Please bring these" />
            <Reveal>
              <ul className="space-y-3">
                {documents.map((d) => (
                  <li key={d} className="flex gap-3 rounded-2xl bg-sky-50/80 px-5 py-3.5 text-[15px] text-navy-800">
                    <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-crest-leaf" aria-hidden />{d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section bg-gradient-to-b from-sky-50 to-white">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <SectionHeading kicker="Online enquiry" title="Ask us about admission"
              intro="Share a few details and our admissions team will call you back, usually within two working days." />
            <Reveal className="hidden lg:block">
              <Image src="/images/nurturing-values.png" alt="" width={200} height={200} className="h-44 w-44 opacity-90" />
            </Reveal>
          </div>
          <Reveal className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-navy-100 md:p-10">
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

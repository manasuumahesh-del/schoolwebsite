import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { ContactCards, MapEmbed } from "@/components/site/ContactBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getContent } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Address, phone numbers, map and contact form for Shanthinikethana Vidya Mandir, 14th Main, MEI Layout, Bagalagunte, Bengaluru 560073.",
};
export const revalidate = 60;

export default async function ContactPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="Contact" title="We'd love to hear from you"
        intro="Questions about admissions, transport or anything else? Call, visit or write to us."
        image="/images/gallery/gate-night.jpg" />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading kicker="Get in touch" title="School office" />
            <ContactCards email={c.contact_email} />
          </div>
          <Reveal className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-navy-100 md:p-10">
            <h2 className="mb-6 font-display text-3xl text-navy-900">Send a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <section className="h-[420px] border-t border-navy-100"><MapEmbed /></section>
    </>
  );
}

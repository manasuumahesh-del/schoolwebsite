import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Programmes } from "@/components/home/Programmes";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { PrincipalMessage } from "@/components/home/PrincipalMessage";
import { Achievements } from "@/components/home/Achievements";
import { Testimonials } from "@/components/home/Testimonials";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { NewsEventsSection } from "@/components/site/NewsEvents";
import { ContactSection } from "@/components/site/ContactBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  getAchievements, getAnnouncements, getContent, getGallery, getPrograms, getTestimonials, getUpcomingEvents,
} from "@/lib/data/public";
import { SCHOOL, SITE_URL } from "@/lib/site";

export const revalidate = 60;

function firstSentences(text: string, n = 3) {
  const parts = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  return parts.slice(0, n).join(" ").trim();
}

export default async function HomePage() {
  const [c, programs, gallery, announcements, events, achievements, testimonials] = await Promise.all([
    getContent(), getPrograms(), getGallery(), getAnnouncements(4), getUpcomingEvents(4), getAchievements(), getTestimonials(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: SCHOOL.name,
    alternateName: SCHOOL.kannadaName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    telephone: SCHOOL.phoneLinks[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SCHOOL.address.line1}, ${SCHOOL.address.line2}`,
      addressLocality: "Bengaluru", postalCode: "560073", addressRegion: "Karnataka", addressCountry: "IN",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero eyebrow={c.hero_eyebrow} title={c.hero_title} subtitle={c.hero_subtitle} />
      <Stats students={+c.stat_students || 0} teachers={+c.stat_teachers || 0} years={+c.stat_years || 0} results={+c.stat_results || 0} />
      <AboutPreview title={c.intro_title} body={c.intro_body} />
      <WhyChoose />
      <Programmes programs={programs} />
      <FacilitiesPreview />
      <PrincipalMessage name={c.principal_name} title={c.principal_title} message={firstSentences(c.principal_message)} />

      <section className="section">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading kicker="Photo gallery" title="Life at Shanthinikethana" />
            <Link href="/gallery" className="btn-outline mb-12 self-start md:mb-16 md:self-auto">Open full gallery</Link>
          </div>
          <GalleryGrid items={gallery.filter((g) => g.media_type === "image")} filters={false} limit={8} />
        </div>
      </section>

      <NewsEventsSection announcements={announcements} events={events} />
      <Achievements items={achievements} />
      <Testimonials items={testimonials} />

      <section className="relative overflow-hidden bg-gold-400">
        <div className="container flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <Reveal>
            <h2 className="font-display text-3xl text-navy-950 md:text-4xl">Admissions open for 2026-27</h2>
            <p className="mt-2 text-navy-900/80">{c.admission_note}</p>
          </Reveal>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/admissions#enquiry" className="btn bg-navy-950 text-white hover:bg-navy-800">Send admission enquiry</Link>
            <a href={`tel:${SCHOOL.phoneLinks[0]}`} className="btn border border-navy-950/30 text-navy-950 hover:bg-navy-950/10">Call the office</a>
          </div>
        </div>
      </section>

      <ContactSection email={c.contact_email} />
    </>
  );
}

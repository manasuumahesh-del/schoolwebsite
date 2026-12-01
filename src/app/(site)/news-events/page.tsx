import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { AnnouncementList, EventList } from "@/components/site/NewsEvents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAnnouncements, getUpcomingEvents } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "News, Announcements & Events",
  description: "Latest circulars, holiday and examination notifications, and upcoming events at Shanthinikethana Vidya Mandir.",
};
export const revalidate = 60;

export default async function NewsEventsPage() {
  const [announcements, events] = await Promise.all([getAnnouncements(50), getUpcomingEvents(50)]);
  return (
    <>
      <PageHero crumb="News & Events" title="What's happening at school"
        intro="Holiday notices, examination schedules, activities and upcoming events — updated by the school office."
        image="/images/gallery/fancy-dress.jpg" />
      <section className="section">
        <div className="container grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading kicker="Notice board" title="Announcements" />
            <AnnouncementList items={announcements} />
          </div>
          <div id="events">
            <SectionHeading kicker="Mark your calendar" title="Upcoming events" />
            <EventList items={events} />
          </div>
        </div>
      </section>
    </>
  );
}

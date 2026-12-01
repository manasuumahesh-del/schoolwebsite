import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { getGallery } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Photo & Video Gallery",
  description: "Photos and videos of campus life, classrooms, Annual Day, sports, cultural programmes, competitions and educational trips at Shanthinikethana Vidya Mandir.",
};
export const revalidate = 60;

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <>
      <PageHero crumb="Gallery" title="Moments from our school"
        intro="Celebrations, classrooms, competitions and trips — a glimpse of everyday life at Shanthinikethana."
        image="/images/gallery/halebidu-trip.jpg" />
      <section className="section">
        <div className="container"><GalleryGrid items={items} /></div>
      </section>
    </>
  );
}

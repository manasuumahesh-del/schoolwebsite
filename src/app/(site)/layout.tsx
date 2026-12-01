import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { PageLoader } from "@/components/site/PageLoader";
import { getContent } from "@/lib/data/public";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <PageLoader />
      <AnnouncementBar text={content.announcement_bar} />
      <Navbar />
      <main id="main">{children}</main>
      <Footer email={content.contact_email} />
      <FloatingActions />
    </>
  );
}

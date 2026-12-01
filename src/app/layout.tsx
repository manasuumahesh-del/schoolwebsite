import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/noto-serif-kannada";
import "./globals.css";
import { SCHOOL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SCHOOL.name} | Pre-Primary, Primary & High School in Bagalagunte, Bengaluru`,
    template: `%s | ${SCHOOL.name}`,
  },
  description:
    "Shanthinikethana Vidya Mandir (Thimmaiah Education Society) — a Govt. of Karnataka recognised school in MEI Layout, Bagalagunte, Bengaluru offering Pre-Nursery to Class 10 with smart classes, labs and value-based education. Admissions open 2026-27.",
  keywords: [
    "Shanthinikethana Vidya Mandir", "school in Bagalagunte", "school MEI Layout", "Nagasandra school",
    "best school Bengaluru north", "LKG UKG admission Bengaluru", "SSLC school Bagalagunte",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SCHOOL.name,
    images: [{ url: "/images/gallery/campus-assembly.jpg", width: 1600, height: 1204, alt: "Students at Shanthinikethana Vidya Mandir" }],
  },
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0b1a42", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

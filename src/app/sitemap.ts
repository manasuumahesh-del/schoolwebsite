import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/academics", "/admissions", "/facilities", "/gallery", "/news-events", "/contact"].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "/news-events" ? "daily" : "weekly",
    priority: p === "" ? 1 : p === "/admissions" ? 0.9 : 0.7,
  }));
}

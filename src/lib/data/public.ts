/** Server-side readers for the public website.
 *  With Supabase configured they read published rows; otherwise (or on any error,
 *  or when a table is empty) they fall back to the bundled sample content. */
import "server-only";
import { isSupabaseConfigured } from "../supabase/config";
import { getPublicServerClient } from "../supabase/server";
import type { Achievement, Announcement, GalleryItem, Program, SchoolEvent, SiteContent, Testimonial } from "../types";
import {
  sampleAchievements, sampleAnnouncements, sampleContent, sampleEvents, sampleGallery, samplePrograms, sampleTestimonials,
} from "./sample";

const today = () => new Date().toISOString().slice(0, 10);

async function read<T>(
  table: string,
  build: (q: any) => any,
  fallback: () => T[],
): Promise<T[]> {
  if (!isSupabaseConfigured) return fallback();
  try {
    const { data, error } = await build(getPublicServerClient().from(table).select("*"));
    if (error) throw error;
    return (data as T[]) ?? [];
  } catch (e) {
    console.error("[public] could not read " + table + ":", (e as Error).message);
    return fallback();
  }
}

const byAnnouncement = (a: Announcement, b: Announcement) =>
  Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date);

export async function getContent(): Promise<SiteContent> {
  const rows = await read<{ key: string; value: string }>("site_content", (q) => q, () => []);
  const content: SiteContent = { ...sampleContent };
  for (const r of rows) if (r.value?.trim()) content[r.key] = r.value;
  return content;
}

export async function getPrograms(): Promise<Program[]> {
  return read<Program>("programs", (q) => q.order("sort_order", { ascending: true }),
    () => [...samplePrograms].sort((a, b) => a.sort_order - b.sort_order));
}

export async function getGallery(): Promise<GalleryItem[]> {
  return read<GalleryItem>("gallery", (q) => q.eq("published", true).order("created_at", { ascending: false }),
    () => sampleGallery.filter((g) => g.published));
}

export async function getAnnouncements(limit = 20): Promise<Announcement[]> {
  return read<Announcement>("announcements",
    (q) => q.eq("published", true).order("pinned", { ascending: false }).order("date", { ascending: false }).limit(limit),
    () => sampleAnnouncements.filter((a) => a.published).sort(byAnnouncement).slice(0, limit));
}

export async function getUpcomingEvents(limit = 20): Promise<SchoolEvent[]> {
  return read<SchoolEvent>("events",
    (q) => q.eq("published", true).gte("event_date", today()).order("event_date", { ascending: true }).limit(limit),
    () => sampleEvents.filter((e) => e.published && e.event_date >= today())
      .sort((a, b) => a.event_date.localeCompare(b.event_date)).slice(0, limit));
}

export async function getAchievements(): Promise<Achievement[]> {
  return read<Achievement>("achievements", (q) => q.eq("published", true).order("year", { ascending: false }),
    () => sampleAchievements.filter((a) => a.published));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return read<Testimonial>("testimonials", (q) => q.eq("published", true).order("created_at", { ascending: true }),
    () => sampleTestimonials.filter((t) => t.published));
}

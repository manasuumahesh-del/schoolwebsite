"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import clsx from "clsx";
import type { GalleryItem } from "@/lib/types";

export const GALLERY_CATEGORIES: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "campus", label: "Campus" },
  { value: "classrooms", label: "Classrooms" },
  { value: "annual-day", label: "Annual Day" },
  { value: "sports", label: "Sports" },
  { value: "cultural", label: "Cultural" },
  { value: "competitions", label: "Competitions" },
  { value: "trips", label: "Educational trips" },
  { value: "activities", label: "Student activities" },
];

const isEmbed = (url: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(url);
const toEmbed = (url: string) => {
  const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1` : url;
};

export function GalleryGrid({ items, filters = true, limit }: { items: GalleryItem[]; filters?: boolean; limit?: number }) {
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState<number | null>(null);

  const shown = useMemo(() => {
    const list = cat === "all" ? items : items.filter((i) => i.category === cat);
    return limit ? list.slice(0, limit) : list;
  }, [items, cat, limit]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (index === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", on); document.body.style.overflow = ""; };
  }, [index, close, step]);

  const available = new Set(items.map((i) => i.category));
  const current = index !== null ? shown[index] : null;

  return (
    <div>
      {filters && (
        <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0" role="tablist" aria-label="Filter gallery">
          {GALLERY_CATEGORIES.filter((c) => c.value === "all" || available.has(c.value as any)).map((c) => (
            <button key={c.value} role="tab" aria-selected={cat === c.value} onClick={() => setCat(c.value)}
              className={clsx("relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                cat === c.value ? "text-white" : "text-navy-700 hover:bg-navy-50")}>
              {cat === c.value && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-navy-800" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      )}

      <LayoutGroup>
        <motion.ul layout className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {shown.map((item, i) => (
              <motion.li layout key={item.id}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }} className="mb-3 break-inside-avoid md:mb-4">
                <button onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-navy-100 text-left"
                  aria-label={`Open ${item.title}`}>
                  <Image src={item.media_type === "video" ? item.thumbnail_url || "/images/gallery/campus-assembly.jpg" : item.url}
                    alt={item.title} width={600} height={i % 3 === 0 ? 760 : 460}
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                    className={clsx("w-full object-cover transition-transform duration-700 group-hover:scale-105", i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}
                    unoptimized={item.url.startsWith("data:")} />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.title}
                  </span>
                  {item.media_type === "video" && (
                    <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden />
                    </span>
                  )}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      {shown.length === 0 && <p className="py-16 text-center text-navy-500">No photos in this category yet.</p>}

      <AnimatePresence>
        {current && (
          <motion.div role="dialog" aria-modal="true" aria-label={current.title}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button onClick={close} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            {shown.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6" aria-label="Previous">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6" aria-label="Next">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
            <motion.figure key={current.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              className="flex max-h-full w-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
              {current.media_type === "video" ? (
                isEmbed(current.url) ? (
                  <iframe src={toEmbed(current.url)} title={current.title} className="aspect-video w-full rounded-xl" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                ) : (
                  <video src={current.url} poster={current.thumbnail_url ?? undefined} controls autoPlay playsInline className="max-h-[78vh] w-full rounded-xl bg-black" />
                )
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={current.url} alt={current.title} className="max-h-[80vh] w-auto rounded-xl object-contain" />
              )}
              <figcaption className="mt-4 text-center text-white/85">
                {current.title} <span className="ml-2 text-sm text-white/50">{(index ?? 0) + 1} / {shown.length}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface CommunityPhoto {
  src: string;
  title: string;
  tag: string;
  meta: string;
}

export const COMMUNITY_PHOTOS: CommunityPhoto[] = [
  {
    src: "/photos/meetup-1.jpg",
    title: "Galeri Meja Bahasa",
    tag: "Session I",
    meta: "2026 · Diskusi Lintas Bahasa",
  },
  {
    src: "/photos/meetup-2.jpg",
    title: "Lingkar Akhir Pekan",
    tag: "Session II",
    meta: "2026 · Weekend Meetup",
  },
  {
    src: "/photos/meetup-3.jpg",
    title: "Wajah Baru & Veteran",
    tag: "Session III",
    meta: "2026 · 63,7% Returning",
  },
  {
    src: "/photos/meetup-4.jpg",
    title: "Sore Percakapan",
    tag: "Session IV",
    meta: "2026 · Polyglot Tables",
  },
  {
    src: "/photos/meetup-5.jpg",
    title: "Full House Meetup",
    tag: "Session V",
    meta: "2026 · 47 Pendaftar",
  },
  {
    src: "/photos/meetup-6.jpg",
    title: "Tawa Lintas Meja",
    tag: "Session VI",
    meta: "2026 · Community Circle",
  },
  {
    src: "/photos/meetup-7.jpg",
    title: "Ruang Pulang Bersama",
    tag: "Session VII",
    meta: "2026 · 7 Bahasa Aktif",
  },
  {
    src: "/photos/meetup-8.jpg",
    title: "Penutup Tahun '26",
    tag: "Session VIII",
    meta: "Nov 2026 · 72,3% Hadir",
  },
];

export default function PhotoLightbox({
  activeIndex,
  onSelect,
  onClose,
}: {
  activeIndex: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        onSelect((activeIndex + 1) % COMMUNITY_PHOTOS.length);
      if (e.key === "ArrowLeft")
        onSelect(
          (activeIndex - 1 + COMMUNITY_PHOTOS.length) % COMMUNITY_PHOTOS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, onClose, onSelect]);

  if (activeIndex === null) return null;
  const current = COMMUNITY_PHOTOS[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060C14]/95 p-4 text-white backdrop-blur-xl sm:p-6"
    >
      {/* Top Bar (Gregor Collienne editorial style) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-white/10 pb-3"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-300">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(COMMUNITY_PHOTOS.length).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-white/20" />
          <span className="font-serif text-xl sm:text-2xl">{current.title}</span>
          <span className="hidden text-xs text-slate-400 sm:inline">
            — {current.meta}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-white/15"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Stage + Desktop Left Filmstrip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto my-auto flex w-full max-w-6xl items-center justify-center gap-6 py-3"
      >
        {/* Vertical Filmstrip on Desktop (inspired by kolase_reference.mp4) */}
        <div className="hidden flex-col gap-2 md:flex">
          {COMMUNITY_PHOTOS.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => onSelect(idx)}
              className={`block h-12 w-16 overflow-hidden rounded-md border transition ${
                idx === activeIndex
                  ? "scale-105 border-amber-300 ring-2 ring-amber-300/40"
                  : "border-white/15 opacity-50 hover:opacity-90"
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="block h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main Photo */}
        <div className="relative flex flex-1 items-center justify-center">
          <button
            type="button"
            onClick={() =>
              onSelect(
                (activeIndex - 1 + COMMUNITY_PHOTOS.length) %
                  COMMUNITY_PHOTOS.length
              )
            }
            aria-label="Foto sebelumnya"
            className="absolute left-2 z-10 rounded-full border border-white/20 bg-black/50 p-2.5 text-white backdrop-blur-md transition hover:bg-black/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <img
            src={current.src}
            alt={current.title}
            className="max-h-[66vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl sm:max-h-[72vh]"
          />

          <button
            type="button"
            onClick={() =>
              onSelect((activeIndex + 1) % COMMUNITY_PHOTOS.length)
            }
            aria-label="Foto berikutnya"
            className="absolute right-2 z-10 rounded-full border border-white/20 bg-black/50 p-2.5 text-white backdrop-blur-md transition hover:bg-black/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Filmstrip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-md items-center gap-2 overflow-x-auto pb-1 md:hidden no-scrollbar"
      >
        {COMMUNITY_PHOTOS.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onSelect(idx)}
            className={`block h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
              idx === activeIndex
                ? "border-amber-300 opacity-100"
                : "border-white/15 opacity-50"
            }`}
          >
            <img
              src={item.src}
              alt={item.title}
              className="block h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

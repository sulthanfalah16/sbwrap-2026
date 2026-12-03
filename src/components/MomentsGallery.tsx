"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import type { SummaryData } from "@/types/wrap";

const GALLERY_ITEMS = [
  {
    src: "/photos/meetup-1.jpg",
    title: "Ruang Meja Bahasa",
    caption: "Diskusi hangat lintas level & bahasa di ruang galeri.",
  },
  {
    src: "/photos/meetup-2.jpg",
    title: "Lingkar Akhir Pekan",
    caption: "Puluhan wajah baru & veteran bertemu di satu ruangan.",
  },
  {
    src: "/photos/meetup-3.jpg",
    title: "Cerita Setelah Sesi",
    caption: "Dari canggung di menit pertama sampai akrab di foto penutup.",
  },
  {
    src: "/photos/meetup-4.jpg",
    title: "Sore Penuh Percakapan",
    caption: "Meja-meja penuh catatan, tawa, dan pertukaran budaya.",
  },
  {
    src: "/photos/meetup-5.jpg",
    title: "Rumah Bersama",
    caption: "Energi pertemuan rutin yang menjaga 63,7% peserta terus pulang.",
  },
  {
    src: "/photos/meetup-6.jpg",
    title: "Momen Lintas Bahasa",
    caption: "English, Japanese, Mandarin, German, hingga Korean dalam satu atap.",
  },
  {
    src: "/photos/meetup-7.jpg",
    title: "Kebersamaan 2026",
    caption: "Setiap meetup selalu melahirkan lingkaran pertemanan baru.",
  },
  {
    src: "/photos/meetup-8.jpg",
    title: "Penutup Tahun Berkesan",
    caption: "Antusiasme tinggi menjelang akhir perjalanan 2026.",
  },
];

export default function MomentsGallery({ data }: { data: SummaryData }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openPhoto = (idx: number) => setLightboxIdx(idx);
  const closePhoto = () => setLightboxIdx(null);
  const prevPhoto = () =>
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  const nextPhoto = () =>
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
    );

  return (
    <section
      id="momen"
      className="bg-[#0B1622] py-20 text-[#F8FAFC] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#10B981]">
            Bab 03 · Momen Puncak &amp; Di Luar Meja
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-white sm:text-6xl">
            Lebih dari Sekadar Meja Bahasa.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Soekabahasa hidup baik saat sesi rutin penuh sesak maupun saat kita
            keluar dari meja belajar untuk berbuka puasa, main padel, dan
            mencoba kelas kolaborasi.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Closing Event 2026-11 */}
          <div className="rounded-3xl border border-white/10 bg-[#122133] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                {data.highlights.closingEvent2026.date}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                #2 Terbesar Sepanjang Masa
              </span>
            </div>
            <h3 className="mt-4 font-serif text-3xl text-white">
              {data.highlights.closingEvent2026.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Penutup tahun yang membuktikan energi komunitas tetap menyala
              hingga November.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Pendaftar
                </p>
                <p className="mt-1 font-serif text-3xl text-white tabular-nums">
                  {data.highlights.closingEvent2026.registrations}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Hadir Fisik
                </p>
                <p className="mt-1 font-serif text-3xl text-sky-400 tabular-nums">
                  {data.highlights.closingEvent2026.attended}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Kehadiran
                </p>
                <p className="mt-1 font-serif text-3xl text-emerald-400 tabular-nums">
                  {data.highlights.closingEvent2026.attendanceRatePct
                    .toFixed(1)
                    .replace(".", ",")}
                  %
                </p>
              </div>
            </div>
          </div>

          {/* All-Time Peak + 3 Sampingan Events */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#122133] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                    All-Time Peak · {data.highlights.peakEventAllTime.id}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-white sm:text-3xl">
                    {data.highlights.peakEventAllTime.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-serif text-4xl text-white tabular-nums sm:text-5xl">
                    {data.highlights.peakEventAllTime.registrations}
                  </p>
                  <p className="text-xs text-slate-400">pendaftar</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#122133] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl text-white">
                  3 Acara Sampingan 2026
                </h3>
                <span className="text-xs font-semibold text-emerald-400">
                  85,7% pesertanya adalah wajah lama
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {data.highlights.sampingan2026.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-white/10 bg-[#0B1622] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {ev.id}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      {ev.name}
                    </p>
                    <p className="mt-3 font-serif text-2xl text-sky-400 tabular-nums">
                      {ev.registrations}{" "}
                      <span className="font-sans text-xs font-normal text-slate-400">
                        peserta
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Photo Strip (Gallery Detail Modal like kolase_reference.mp4) */}
        <div className="mt-14">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Arsip Dokumentasi
              </p>
              <h3 className="mt-1 font-serif text-2xl text-white sm:text-3xl">
                Klik foto untuk melihat lebih dekat
              </h3>
            </div>
            <span className="hidden text-xs text-slate-400 sm:inline">
              8 Dokumentasi Pilihan 2026
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openPhoto(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#122133] text-left focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition group-hover:opacity-95" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="hidden text-[11px] text-slate-300 sm:line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIdx].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={closePhoto}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <div>
                <p className="font-serif text-2xl">
                  {GALLERY_ITEMS[lightboxIdx].title}
                </p>
                <p className="text-xs text-slate-300">
                  {GALLERY_ITEMS[lightboxIdx].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={closePhoto}
                aria-label="Tutup galeri"
                className="rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full max-h-[72vh] overflow-hidden rounded-2xl border border-white/15 bg-[#0B1622]">
              <Image
                src={GALLERY_ITEMS[lightboxIdx].src}
                alt={GALLERY_ITEMS[lightboxIdx].title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={prevPhoto}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </button>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {lightboxIdx + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={nextPhoto}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
              >
                Berikutnya <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SummaryData } from "@/types/wrap";
import PhotoLightbox, { COMMUNITY_PHOTOS } from "./PhotoLightbox";

export default function MomentsGallery({ data }: { data: SummaryData }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      <section
        id="momen"
        className="renaissance-paper scroll-mt-16 py-16 text-slate-950 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          {/* Chapter Header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-700">
                Chapter III · Di Dalam &amp; Luar Meja
              </p>
              <h2 className="mt-1.5 font-serif text-4xl leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">
                Lebih dari Sekadar Meja Bahasa.
              </h2>
            </div>
            <p className="font-serif italic text-lg text-slate-600 sm:text-xl">
              Dari kafe penuh sesak ke lapangan padel &amp; bukber.
            </p>
          </div>

          {/* Visual Diptych: Real Finale Photo Card + AI Courtyard Painting Card */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Card: Closing Event 2026-11 over Real Crowd Photo */}
            <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-stone-300/80 bg-[#08111D] p-6 text-white shadow-md sm:min-h-[380px] sm:p-8 lg:col-span-6">
              <img
                src="/photos/meetup-5.jpg"
                alt="Suasana penuh antusiasme di meetup Soekabahasa"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/55 to-[#08111D]/30" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300 backdrop-blur-md">
                  {data.highlights.closingEvent2026.date}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-[10px] font-bold text-emerald-300 backdrop-blur-md">
                  All-Time Peak: Agu &apos;25 (49)
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-16">
                <h3 className="font-serif text-3xl text-white sm:text-4xl">
                  {data.highlights.closingEvent2026.name}
                </h3>
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-[#08111D]/80 p-4 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] uppercase text-slate-400">
                      Daftar
                    </p>
                    <p className="font-serif text-3xl text-white tabular-nums sm:text-4xl">
                      {data.highlights.closingEvent2026.registrations}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-slate-400">
                      Hadir
                    </p>
                    <p className="font-serif text-3xl text-sky-300 tabular-nums sm:text-4xl">
                      {data.highlights.closingEvent2026.attended}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-slate-400">
                      Rate
                    </p>
                    <p className="font-serif text-3xl text-emerald-300 tabular-nums sm:text-4xl">
                      72,3%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Sampingan Events over Renaissance Courtyard Painting */}
            <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-stone-300/80 bg-[#08111D] p-6 text-white shadow-md sm:min-h-[380px] sm:p-8 lg:col-span-6">
              <img
                src="/art/beyond-courtyard.jpg"
                alt="Ilustrasi halaman Renaissance dengan raket padel, lentera bukber, dan buku"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/45 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-md">
                  3 Sampingan &apos;26
                </span>
                <span className="rounded-full border border-amber-300/35 bg-black/55 px-3 py-1 font-mono text-[10px] font-bold text-amber-200 backdrop-blur-md">
                  85,7% Wajah Lama
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-16">
                <h3 className="font-serif text-3xl text-white sm:text-4xl">
                  Bukber, Padel &amp; Kelas Kolaborasi
                </h3>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {data.highlights.sampingan2026.map((ev, idx) => {
                    const shortLabel =
                      idx === 0 ? "Bukber" : idx === 1 ? "Padel" : "EPLC Class";
                    return (
                      <div
                        key={ev.id}
                        className="rounded-2xl border border-white/15 bg-[#08111D]/85 p-3.5 backdrop-blur-md"
                      >
                        <p className="truncate text-xs font-bold text-white">
                          {shortLabel}
                        </p>
                        <p className="mt-1 font-serif text-3xl text-amber-300 tabular-nums">
                          {ev.registrations}
                        </p>
                        <p className="font-mono text-[9px] uppercase text-slate-400">
                          peserta
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 8 Real Community Photos — Explicit Width & Height on Mobile & Desktop */}
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Galeri Dokumentasi 2026 · Tap untuk Layar Penuh
              </span>
              <span className="font-mono text-xs text-slate-500">8 Foto</span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {COMMUNITY_PHOTOS.map((item, idx) => {
                const isWide = idx === 1 || idx === 6;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`group relative block w-full overflow-hidden rounded-2xl border border-stone-300/80 bg-[#08111D] p-0 text-left shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      isWide
                        ? "col-span-2 h-[190px] sm:col-span-2 sm:h-[240px]"
                        : "col-span-1 h-[165px] sm:h-[240px]"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-amber-300">
                          {item.tag}
                        </p>
                        <p className="truncate text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PhotoLightbox
        activeIndex={lightboxIdx}
        onSelect={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </>
  );
}

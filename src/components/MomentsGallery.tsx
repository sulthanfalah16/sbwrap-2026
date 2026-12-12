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
        className="scroll-mt-16 bg-[#f6f2e9] py-14 text-[#3d0c0f] sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-secondary text-xl font-bold tracking-tight text-[#3d0c0f] sm:text-3xl md:text-[34px]">
                CHAPTER III
              </p>
              <p className="font-primary mt-0.5 text-xs text-[#3d0c0f] sm:text-base">
                [DI DALAM &amp; LUAR MEJA]
              </p>
              <h2 className="font-primary mt-3 text-4xl leading-[0.96] text-[#3d0c0f] sm:text-6xl">
                Lebih dari Sekadar Meja Bahasa.
              </h2>
            </div>
            <p className="font-secondary italic text-lg text-[#3d0c0f]/85 sm:text-2xl">
              Dari kafe penuh sesak ke lapangan padel &amp; bukber.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Highlight 1: Closing Meetup Nov 2026 */}
            <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[36px] border-[2.5px] border-white bg-[#000000] p-6 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:min-h-[390px] sm:p-8 lg:col-span-6">
              <img
                src="/photos/meetup-5.jpg"
                alt="Suasana penuh antusiasme di meetup Soekabahasa"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-primary rounded-full bg-white px-3.5 py-1 text-xs text-[#000000]">
                  {data.highlights.closingEvent2026.date}
                </span>
                <span className="font-primary rounded-full border border-white/30 bg-black/65 px-3.5 py-1 text-xs text-white backdrop-blur-md">
                  Peak Agu &apos;25: 49
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-16">
                <h3 className="font-primary text-3xl text-white sm:text-4xl">
                  {data.highlights.closingEvent2026.name}
                </h3>
                <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/20 bg-black/85 p-4 backdrop-blur-md">
                  <div>
                    <p className="font-secondary italic text-xs text-white/75">
                      Daftar
                    </p>
                    <p className="font-primary mt-0.5 text-3xl text-white tabular-nums sm:text-4xl">
                      {data.highlights.closingEvent2026.registrations}
                    </p>
                  </div>
                  <div>
                    <p className="font-secondary italic text-xs text-white/75">
                      Hadir
                    </p>
                    <p className="font-primary mt-0.5 text-3xl text-white tabular-nums sm:text-4xl">
                      {data.highlights.closingEvent2026.attended}
                    </p>
                  </div>
                  <div>
                    <p className="font-secondary italic text-xs text-white/75">
                      Rate
                    </p>
                    <p className="font-primary mt-0.5 text-3xl text-white tabular-nums sm:text-4xl">
                      72,3%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlight 2: 3 Sampingan 2026 */}
            <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[36px] border-[2.5px] border-white bg-[#000000] p-6 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:min-h-[390px] sm:p-8 lg:col-span-6">
              <img
                src="/art/beyond-courtyard.jpg"
                alt="Ilustrasi halaman Renaissance dengan raket padel, lentera bukber, dan buku"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-primary rounded-full bg-white px-3.5 py-1 text-xs text-[#000000]">
                  3 Sub-activity &apos;26
                </span>
                <span className="font-primary rounded-full border border-white/30 bg-black/65 px-3.5 py-1 text-xs text-white backdrop-blur-md">
                  85,7% Wajah Lama
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-16">
                <h3 className="font-primary text-3xl text-white sm:text-4xl">
                  Bukber, Padel &amp; Kelas Kolaborasi
                </h3>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {data.highlights.sampingan2026.map((ev, idx) => {
                    const shortLabel =
                      idx === 0 ? "Bukber" : idx === 1 ? "Padel" : "EPLC Class";
                    return (
                      <div
                        key={ev.id}
                        className="rounded-2xl border border-white/20 bg-black/85 p-3.5 backdrop-blur-md"
                      >
                        <p className="font-primary truncate text-xs text-white">
                          {shortLabel}
                        </p>
                        <p className="font-primary mt-1 text-3xl text-white tabular-nums">
                          {ev.registrations}
                        </p>
                        <p className="font-secondary italic text-xs text-white/75">
                          peserta
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 8-Photo Interactive Documentation Gallery */}
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-secondary italic text-base text-[#3d0c0f]/85 sm:text-lg">
                Galeri Dokumentasi 2026 · Tap untuk Layar Penuh
              </span>
              <span className="font-primary rounded-full bg-[#000000] px-3 py-1 text-xs text-white">
                8 Foto
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
              {COMMUNITY_PHOTOS.map((item, idx) => {
                const isWide = idx === 1 || idx === 6;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`group relative block w-full overflow-hidden rounded-[24px] border-2 border-white bg-[#000000] p-0 text-left shadow-[0_14px_30px_-14px_rgba(0,0,0,0.4)] focus:outline-none focus:ring-2 focus:ring-[#3d0c0f] ${
                      isWide
                        ? "col-span-2 h-[195px] sm:col-span-2 sm:h-[245px]"
                        : "col-span-1 h-[170px] sm:h-[245px]"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-secondary italic text-xs text-[#f6f2e9]">
                          {item.tag}
                        </p>
                        <p className="font-primary truncate text-xs text-white sm:text-sm">
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/85 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

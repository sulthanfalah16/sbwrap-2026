"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Layers, Sparkles } from "lucide-react";
import PhotoLightbox, { COMMUNITY_PHOTOS } from "./PhotoLightbox";

interface CollageFrame {
  photoIndex: number;
  top: string;
  left?: string;
  right?: string;
  sizeClass: string;
  speed: number;
}

const COLLAGE_FRAMES: CollageFrame[] = [
  {
    photoIndex: 0,
    top: "5.5%",
    left: "3.5%",
    sizeClass:
      "w-[114px] h-[148px] sm:w-[185px] sm:h-[240px] md:w-[230px] md:h-[300px]",
    speed: -110,
  },
  {
    photoIndex: 1,
    top: "7.5%",
    right: "3.5%",
    sizeClass:
      "w-[138px] h-[104px] sm:w-[225px] sm:h-[168px] md:w-[290px] md:h-[216px]",
    speed: -185,
  },
  {
    photoIndex: 2,
    top: "33%",
    left: "3.5%",
    sizeClass:
      "w-[132px] h-[99px] sm:w-[215px] sm:h-[162px] md:w-[275px] md:h-[206px]",
    speed: -220,
  },
  {
    photoIndex: 4,
    top: "35.5%",
    right: "3.5%",
    sizeClass:
      "w-[132px] h-[99px] sm:w-[230px] sm:h-[172px] md:w-[300px] md:h-[224px]",
    speed: -155,
  },
  {
    photoIndex: 3,
    top: "50%",
    left: "7%",
    sizeClass:
      "w-[140px] h-[105px] sm:w-[220px] sm:h-[165px] md:w-[280px] md:h-[210px]",
    speed: -250,
  },
  {
    photoIndex: 5,
    top: "55%",
    right: "6%",
    sizeClass:
      "w-[132px] h-[100px] sm:w-[215px] sm:h-[160px] md:w-[275px] md:h-[206px]",
    speed: -195,
  },
  {
    photoIndex: 6,
    top: "68%",
    left: "8%",
    sizeClass:
      "w-[140px] h-[105px] sm:w-[230px] sm:h-[172px] md:w-[290px] md:h-[218px]",
    speed: -170,
  },
  {
    photoIndex: 7,
    top: "72%",
    right: "7%",
    sizeClass:
      "w-[142px] h-[106px] sm:w-[235px] sm:h-[176px] md:w-[305px] md:h-[228px]",
    speed: -235,
  },
];

function FloatingPhoto({
  frame,
  scrollYProgress,
  onOpen,
}: {
  frame: CollageFrame;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  onOpen: (index: number) => void;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, frame.speed]);
  const photo = COMMUNITY_PHOTOS[frame.photoIndex];

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(frame.photoIndex)}
      style={{
        top: frame.top,
        left: frame.left,
        right: frame.right,
        y,
      }}
      aria-label={`Lihat foto ${photo.title}`}
      className={`group pointer-events-auto absolute block overflow-hidden rounded-lg sm:rounded-xl border border-white/20 bg-[#101E30] p-0 text-left shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:z-30 hover:scale-[1.04] focus:outline-none focus:ring-2 focus:ring-amber-300 ${frame.sizeClass}`}
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="eager"
        decoding="async"
        className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
      <span className="pointer-events-none absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[10px] font-medium tracking-wide text-white/95 sm:bottom-2.5 sm:left-3 sm:right-3 sm:text-[11px]">
        <span className="truncate font-serif italic">{photo.tag}</span>
        <span className="hidden text-amber-300 sm:inline">Zoom +</span>
      </span>
    </motion.button>
  );
}

export default function HeroParallax({
  isStaged = true,
  onStartJourney,
  onJumpToWrap,
  onShowAll,
}: {
  isStaged?: boolean;
  onStartJourney?: () => void;
  onJumpToWrap?: () => void;
  onShowAll?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [editionHover, setEditionHover] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.95, 0.9]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 0.96],
    [1, 1, 0.15]
  );

  return (
    <>
      <section
        ref={containerRef}
        aria-label="Hero #SBWrap2026"
        className="relative h-[220vh] bg-[#08111D] text-[#F8FAFC]"
      >
        {/* Top Bar */}
        <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 pt-4 sm:px-8 sm:pt-6">
          <div className="flex min-w-0 items-center gap-2 whitespace-nowrap">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300 sm:text-xs sm:tracking-[0.22em]">
              Soekabahasa
            </span>
            <span className="h-3 w-px shrink-0 bg-white/25" />
            <span className="font-serif italic text-sm text-slate-100 sm:text-base">
              Editions &apos;26
            </span>
          </div>
          <button
            type="button"
            onClick={onJumpToWrap}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-300/45 bg-[#08111D]/65 px-3 py-1.5 text-[11px] font-semibold text-amber-100 backdrop-blur-md transition hover:bg-amber-300/25 sm:px-4 sm:text-xs"
          >
            <Sparkles className="h-3 w-3 text-amber-300 sm:h-3.5 sm:w-3.5" />
            <span>Cek Wrap</span>
            <span className="hidden sm:inline">Kamu</span>
          </button>
        </header>

        {/* STICKY CENTERPIECE */}
        <div className="sticky top-0 z-10 flex h-svh flex-col items-center justify-center overflow-hidden px-4 text-center pointer-events-none">
          <img
            src="/art/story-card-fresco.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08111D]/35 via-[#08111D]/15 to-[#08111D]/55" />

          <svg
            aria-hidden="true"
            viewBox="0 0 800 800"
            className="pointer-events-none absolute h-[460px] w-[460px] text-amber-200/20 sm:h-[740px] sm:w-[740px]"
          >
            <circle
              cx="400"
              cy="400"
              r="320"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="400"
              cy="400"
              r="198"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <line
              x1="80"
              y1="400"
              x2="720"
              y2="400"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <line
              x1="400"
              y1="80"
              x2="400"
              y2="720"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </svg>

          <motion.div
            style={{ scale: titleScale, opacity: titleOpacity }}
            className="relative z-10 max-w-3xl rounded-3xl px-4 py-4"
          >
            <p className="font-serif italic text-lg tracking-wide text-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
              Edition MMXXVI · 2023 - 2026
            </p>

            <h1 className="mt-1.5 font-serif text-[3.35rem] leading-[0.92] tracking-[-0.02em] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.95)] sm:text-8xl md:text-[9.5rem] select-none">
              #SBWrap2026
            </h1>

            <button
              type="button"
              onMouseEnter={() => setEditionHover(true)}
              onMouseLeave={() => setEditionHover(false)}
              onClick={() => setEditionHover((v) => !v)}
              className="pointer-events-auto mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#08111D]/65 px-4 py-1.5 backdrop-blur-md transition hover:border-amber-300/50"
            >
              <span className="font-serif italic text-base text-amber-200 sm:text-xl">
                {editionHover
                  ? "EN · 日本語 · 中文 · DE · 한국어 · FR · EO"
                  : "The Polyglot Renaissance"}
              </span>
            </button>

            <div className="mt-3.5 inline-flex items-center justify-center gap-3 rounded-full bg-[#08111D]/45 px-4 py-1 text-[11px] font-medium tracking-wider text-slate-100 backdrop-blur-xs sm:gap-5 sm:text-xs">
              <span>
                <strong className="font-semibold text-white">477</strong> Jiwa
              </span>
              <span className="text-amber-300">✦</span>
              <span>
                <strong className="font-semibold text-white">1.115</strong> Cerita
              </span>
              <span className="text-amber-300">✦</span>
              <span>
                <strong className="font-semibold text-white">39</strong> Acara
              </span>
            </div>
          </motion.div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#08111D]/70 px-3.5 py-1 text-xs tracking-wide text-slate-100 backdrop-blur-md">
            <span className="font-serif italic text-sm text-amber-200">
              Scroll untuk membuka kolase
            </span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-amber-300" />
          </div>
        </div>

        {/* FOREGROUND COLLAGE LAYER */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1440px] overflow-hidden">
          {COLLAGE_FRAMES.map((frame) => (
            <FloatingPhoto
              key={frame.photoIndex}
              frame={frame}
              scrollYProgress={scrollYProgress}
              onOpen={setLightboxIdx}
            />
          ))}
        </div>

        {/* Bottom Prologue Stage Gate (when in Staged Mode) */}
        {isStaged ? (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#08111D] via-[#08111D]/92 to-transparent px-4 pb-12 pt-24 text-center sm:pb-16">
            <p className="font-serif italic text-lg text-amber-200 sm:text-xl">
              Enam bab perjalanan, dibuka satu per satu.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartJourney}
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_14px_35px_-8px_rgba(252,211,77,0.5)] transition hover:scale-[1.02] hover:bg-amber-200"
              >
                <span>Mulai Chapter I: Kilas Balik</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onShowAll}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:bg-white/15"
              >
                <Layers className="h-3.5 w-3.5 text-amber-300" />
                <span>Lihat Semua Bab Sekaligus</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-b from-transparent to-[#F9F7F2]" />
        )}
      </section>

      <PhotoLightbox
        activeIndex={lightboxIdx}
        onSelect={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </>
  );
}

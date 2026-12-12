"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Layers } from "lucide-react";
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
    top: "6%",
    left: "3%",
    sizeClass:
      "w-[114px] h-[148px] sm:w-[185px] sm:h-[240px] md:w-[225px] md:h-[292px]",
    speed: -110,
  },
  {
    photoIndex: 1,
    top: "8%",
    right: "3%",
    sizeClass:
      "w-[138px] h-[104px] sm:w-[225px] sm:h-[168px] md:w-[285px] md:h-[212px]",
    speed: -185,
  },
  {
    photoIndex: 2,
    top: "33%",
    left: "3.5%",
    sizeClass:
      "w-[132px] h-[99px] sm:w-[215px] sm:h-[162px] md:w-[270px] md:h-[202px]",
    speed: -220,
  },
  {
    photoIndex: 4,
    top: "35.5%",
    right: "3.5%",
    sizeClass:
      "w-[132px] h-[99px] sm:w-[225px] sm:h-[170px] md:w-[290px] md:h-[218px]",
    speed: -155,
  },
  {
    photoIndex: 3,
    top: "50%",
    left: "6.5%",
    sizeClass:
      "w-[140px] h-[105px] sm:w-[220px] sm:h-[165px] md:w-[275px] md:h-[206px]",
    speed: -250,
  },
  {
    photoIndex: 5,
    top: "55%",
    right: "5.5%",
    sizeClass:
      "w-[132px] h-[100px] sm:w-[215px] sm:h-[160px] md:w-[270px] md:h-[202px]",
    speed: -195,
  },
  {
    photoIndex: 6,
    top: "68%",
    left: "7.5%",
    sizeClass:
      "w-[140px] h-[105px] sm:w-[225px] sm:h-[170px] md:w-[285px] md:h-[214px]",
    speed: -170,
  },
  {
    photoIndex: 7,
    top: "72%",
    right: "6.5%",
    sizeClass:
      "w-[142px] h-[106px] sm:w-[230px] sm:h-[174px] md:w-[295px] md:h-[222px]",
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
      className={`group pointer-events-auto absolute block overflow-hidden rounded-xl border-2 border-white bg-[#000000] p-0 text-left shadow-[0_24px_55px_-14px_rgba(61,12,15,0.38)] transition-transform duration-500 hover:z-30 hover:scale-[1.04] focus:outline-none focus:ring-2 focus:ring-[#3d0c0f] sm:rounded-2xl ${frame.sizeClass}`}
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="eager"
        decoding="async"
        className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-90" />
      <span className="pointer-events-none absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[10px] font-medium text-white sm:bottom-2.5 sm:left-3 sm:right-3 sm:text-[11px]">
        <span className="font-secondary truncate italic">{photo.tag}</span>
        <span className="font-primary hidden text-[#f6f2e9] sm:inline">
          Zoom +
        </span>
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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.96, 0.92]);
  const stageOpacity = useTransform(
    scrollYProgress,
    [0, 0.78, 0.98],
    [1, 1, 0.22]
  );
  const stickyCueOpacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.46],
    [1, 1, 0]
  );

  return (
    <>
      <section
        id="prolog"
        ref={containerRef}
        aria-label="Cover #SBWrap2026"
        className="relative h-[220vh] bg-[#ebe4d8] text-[#3d0c0f]"
      >
        {/* Top Navigation Bar */}
        <header className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7">
          <a
            href="#prolog"
            className="font-primary text-base text-[#000000] sm:text-xl md:text-[22px]"
          >
            SOEKABAHASA
          </a>

          <button
            type="button"
            onClick={onJumpToWrap}
            className="btn-black shrink-0 px-4 py-2 text-xs sm:px-7 sm:py-3 sm:text-base"
          >
            Cek Wrap Kamu
          </button>
        </header>

        {/* STICKY NEW RENAISSANCE COVER CENTERPIECE */}
        <div className="pointer-events-none sticky top-0 z-10 -mt-[64px] flex h-svh flex-col items-center justify-center overflow-hidden px-4 text-center sm:-mt-[84px]">
          <img
            src="/new-assets/cover/bg.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <motion.div
            style={{ scale: stageScale, opacity: stageOpacity }}
            className="relative z-10 flex w-full max-w-[820px] flex-col items-center pt-10 sm:pt-12"
          >
            {/* Floating Chat Icon anchored tightly above the Cherub Statue */}
            <motion.img
              src="/new-assets/cover/icon-chat.webp"
              alt="Ikon diskusi komunitas"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.5 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none relative z-20 -mb-2 h-auto w-9 select-none sm:-mb-3 sm:w-12 md:w-14"
            />

            {/* Cherub + Surrounding Floating Icons + Lower Cloud/Mist Layers */}
            <div className="relative flex w-full flex-col items-center">
              {/* Floating Left Translation Icon (A/文) */}
              <motion.img
                src="/new-assets/cover/icon-translate.webp"
                alt="Simbol multibahasa"
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-[4%] top-[44%] z-20 h-auto w-11 select-none sm:left-[12%] sm:top-[44%] sm:w-16 md:left-[15%] md:w-[70px]"
              />

              {/* Floating Right EN Icon */}
              <motion.img
                src="/new-assets/cover/icon-en.webp"
                alt="Simbol English"
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[4%] top-[8%] z-20 h-auto w-13 select-none sm:right-[10%] sm:top-[16%] sm:w-18 md:right-[11%] md:w-[86px]"
              />

              {/* Renaissance Cherub Sculpture */}
              <img
                src="/new-assets/cover/cherub.webp"
                alt="Patung cherub Renaissance Soekabahasa"
                loading="eager"
                decoding="async"
                className="pointer-events-none relative z-10 h-auto w-[285px] select-none sm:w-[410px] md:w-[475px]"
              />

              {/* Sculpted Cumulus Cloud Bank across the lower cherub, wordmark & CTA */}
              <img
                src="/new-assets/chapter-2/clouds.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute -bottom-16 left-1/2 z-20 h-auto w-[148%] max-w-[1100px] -translate-x-1/2 select-none opacity-95 [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_80%)] sm:-bottom-20 sm:w-[138%]"
              />

              {/* Soft White Mist Glow behind #SBWRAP2026 for crisp maroon lettering */}
              <img
                src="/new-assets/cover/glow.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute -bottom-10 left-1/2 z-20 h-auto w-[155%] max-w-[980px] -translate-x-1/2 select-none opacity-90 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_80%)] sm:-bottom-14 sm:w-[140%]"
              />

              {/* Original Cover Left & Right Billowing Clouds */}
              <img
                src="/new-assets/cover/clouds.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute -bottom-12 left-1/2 z-20 h-auto w-[136%] max-w-none -translate-x-1/2 select-none opacity-100 sm:-bottom-16 sm:w-screen"
              />
            </div>

            {/* Overlapping #SBWRAP2026 Calligraphic Wordmark & Quick Start CTA */}
            <div className="relative z-30 -mt-24 flex w-full flex-col items-center sm:-mt-36 md:-mt-44">
              <img
                src="/new-assets/cover/wordmark.webp"
                alt="#SBWRAP2026"
                loading="eager"
                decoding="async"
                className="h-auto w-[90%] max-w-[700px] select-none sm:w-[80%] md:w-[76%]"
              />

              <motion.button
                type="button"
                onClick={onStartJourney}
                style={{ opacity: stickyCueOpacity }}
                className="btn-black pointer-events-auto mt-4 px-7 py-3 text-xs shadow-[0_16px_36px_-12px_rgba(0,0,0,0.45)] sm:mt-6 sm:px-12 sm:py-3.5 sm:text-base"
              >
                Buka Chapter Kilas Balik
              </motion.button>
            </div>
          </motion.div>

          {/* Bottom Scroll Cue */}
          <motion.div
            style={{ opacity: stickyCueOpacity }}
            className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#3d0c0f]/15 bg-[#f6f2e9]/90 px-4 py-1.5 text-xs text-[#3d0c0f] shadow-sm backdrop-blur-md"
          >
            <span className="font-secondary italic text-sm text-[#3d0c0f]">
              Scroll untuk membuka kolase foto
            </span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#3d0c0f]" />
          </motion.div>
        </div>

        {/* FOREGROUND PARALLAX MEETUP PHOTO COLLAGE LAYER */}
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
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#f6f2e9] via-[#f6f2e9]/95 to-transparent px-4 pb-12 pt-24 text-center sm:pb-16">
            <p className="font-secondary italic text-lg text-[#3d0c0f] sm:text-2xl">
              Enam chapter perjalanan, dibuka satu per satu.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartJourney}
                className="btn-black inline-flex items-center gap-2 px-7 py-3.5 text-sm shadow-[0_14px_35px_-8px_rgba(0,0,0,0.4)]"
              >
                <span>Buka Chapter I: Kilas Balik</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onShowAll}
                className="font-primary inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#000000] bg-[#f6f2e9]/90 px-5 py-3.5 text-xs text-[#000000] backdrop-blur-md transition hover:bg-black/5"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Lihat Semua Chapter Sekaligus</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-b from-transparent to-[#f6f2e9]" />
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

"use client";

import { motion } from "framer-motion";

export default function HeroParallax({
  onStartJourney,
  onJumpToWrap,
}: {
  onStartJourney?: () => void;
  onJumpToWrap?: () => void;
}) {
  return (
    <section
      id="prolog"
      aria-label="Cover #SBWrap2026"
      className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden bg-[#ebe4d8] sm:min-h-[720px] lg:min-h-[800px]"
    >
      {/* Layered Sunlit Backdrop & Clouds */}
      <img
        src="/new-assets/cover/bg.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <img
        src="/new-assets/cover/clouds.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[86%] w-full object-cover object-bottom"
      />
      <img
        src="/new-assets/cover/glow.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] w-full object-cover object-bottom"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-30 mx-auto flex w-full max-w-7xl items-start justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <a
          href="#prolog"
          className="font-primary pt-1 text-base text-[#000000] sm:text-xl md:text-[22px]"
        >
          SOEKABAHASA
        </a>

        <motion.img
          src="/new-assets/cover/icon-chat.webp"
          alt="Ikon diskusi komunitas"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="mt-1 h-auto w-9 select-none sm:mt-2 sm:w-12 md:w-14"
        />

        <button
          type="button"
          onClick={onJumpToWrap}
          className="btn-black shrink-0 px-4 py-2 text-xs sm:px-7 sm:py-3 sm:text-base"
        >
          Cek Wrap Kamu
        </button>
      </header>

      {/* Center Sculpture & Wordmark Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-9 pt-4 sm:justify-end sm:pb-14 md:pb-16">
        <div className="relative flex w-full max-w-[880px] flex-col items-center">
          {/* Floating Left Translation Icon (A/文) */}
          <motion.img
            src="/new-assets/cover/icon-translate.webp"
            alt="Simbol multibahasa"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
            transition={{
              opacity: { duration: 0.55, delay: 0.15 },
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute left-[3%] top-[46%] z-20 h-auto w-11 select-none sm:left-[12%] sm:top-[45%] sm:w-16 md:left-[14%] md:w-[74px]"
          />

          {/* Floating Right EN Icon */}
          <motion.img
            src="/new-assets/cover/icon-en.webp"
            alt="Simbol English"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, 7, 0] }}
            transition={{
              opacity: { duration: 0.55, delay: 0.25 },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute right-[3%] top-[10%] z-20 h-auto w-13 select-none sm:right-[9%] sm:top-[24%] sm:w-20 md:right-[10%] md:w-[92px]"
          />

          {/* Renaissance Cherub Sculpture */}
          <motion.img
            src="/new-assets/cover/cherub.webp"
            alt="Patung cherub Renaissance Soekabahasa"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative z-10 h-auto w-[310px] select-none sm:w-[440px] md:w-[515px]"
          />

          {/* Overlapping #SBWRAP2026 Calligraphic Wordmark & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 -mt-28 flex w-full flex-col items-center sm:-mt-40 md:-mt-48"
          >
            <img
              src="/new-assets/cover/wordmark.webp"
              alt="#SBWRAP2026"
              loading="eager"
              decoding="async"
              className="h-auto w-[92%] max-w-[740px] select-none sm:w-[82%] md:w-[78%]"
            />

            <button
              type="button"
              onClick={onStartJourney}
              className="btn-black mt-5 px-8 py-3.5 text-sm shadow-[0_16px_36px_-12px_rgba(0,0,0,0.45)] sm:mt-7 sm:px-14 sm:py-4 sm:text-lg"
            >
              Mulai Chapter Kilas Balik
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

interface HeroPhoto {
  src: string;
  alt: string;
  tag: string;
  top: string;
  left?: string;
  right?: string;
  widthClass: string;
  aspectClass: string;
  speed: number;
  rotate: string;
}

const HERO_PHOTOS: HeroPhoto[] = [
  {
    src: "/photos/meetup-1.jpg",
    alt: "Sesi meja bahasa Soekabahasa di ruang galeri",
    tag: "Meja Bahasa",
    top: "8%",
    left: "4%",
    widthClass: "w-32 sm:w-48 md:w-64",
    aspectClass: "aspect-[3/4]",
    speed: -110,
    rotate: "-2.5deg",
  },
  {
    src: "/photos/meetup-2.jpg",
    alt: "Foto bersama peserta Soekabahasa",
    tag: "Weekend Meetup",
    top: "15%",
    right: "4%",
    widthClass: "w-36 sm:w-56 md:w-76",
    aspectClass: "aspect-[4/3]",
    speed: -190,
    rotate: "2deg",
  },
  {
    src: "/photos/meetup-3.jpg",
    alt: "Kebersamaan komunitas Soekabahasa setelah sesi",
    tag: "Polyglot Circle",
    top: "33%",
    left: "8%",
    widthClass: "w-36 sm:w-56 md:w-72",
    aspectClass: "aspect-[4/3]",
    speed: -240,
    rotate: "1.5deg",
  },
  {
    src: "/photos/meetup-5.jpg",
    alt: "Antusiasme peserta di meetup Soekabahasa",
    tag: "Full House",
    top: "40%",
    right: "7%",
    widthClass: "w-36 sm:w-60 md:w-80",
    aspectClass: "aspect-[4/3]",
    speed: -160,
    rotate: "-2deg",
  },
  {
    src: "/photos/meetup-4.jpg",
    alt: "Sesi diskusi bahasa di kafe",
    tag: "Evening Session",
    top: "57%",
    left: "5%",
    widthClass: "w-36 sm:w-56 md:w-72",
    aspectClass: "aspect-[4/3]",
    speed: -270,
    rotate: "-1.5deg",
  },
  {
    src: "/photos/meetup-6.jpg",
    alt: "Peserta menyapa hangat di meja Soekabahasa",
    tag: "2026 Moments",
    top: "63%",
    right: "5%",
    widthClass: "w-36 sm:w-52 md:w-72",
    aspectClass: "aspect-[4/3]",
    speed: -210,
    rotate: "2.5deg",
  },
  {
    src: "/photos/meetup-7.jpg",
    alt: "Dokumentasi akhir pertemuan Soekabahasa",
    tag: "Community",
    top: "78%",
    left: "12%",
    widthClass: "w-36 sm:w-56 md:w-76",
    aspectClass: "aspect-[4/3]",
    speed: -180,
    rotate: "1.5deg",
  },
  {
    src: "/photos/meetup-8.jpg",
    alt: "Meetup penutup Soekabahasa 2026",
    tag: "Closing '26",
    top: "83%",
    right: "10%",
    widthClass: "w-36 sm:w-60 md:w-80",
    aspectClass: "aspect-[4/3]",
    speed: -260,
    rotate: "-1.5deg",
  },
];

function ParallaxPhotoCard({
  photo,
  scrollYProgress,
}: {
  photo: HeroPhoto;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const y = useTransform(scrollYProgress, [0, 1], [40, photo.speed]);

  return (
    <motion.figure
      style={{
        top: photo.top,
        left: photo.left,
        right: photo.right,
        y,
        rotate: photo.rotate,
      }}
      className={`group absolute ${photo.widthClass} ${photo.aspectClass} rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/15 bg-[#122133] pointer-events-auto`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 640px) 160px, (max-width: 1024px) 240px, 320px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        priority={photo.src === "/photos/meetup-1.jpg" || photo.src === "/photos/meetup-2.jpg"}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <figcaption className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium tracking-wide text-white/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span>{photo.tag}</span>
        <span className="text-white/70">Soekabahasa</span>
      </figcaption>
    </motion.figure>
  );
}

export default function HeroParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.96, 0.9]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72, 0.96], [1, 1, 0.15]);

  return (
    <section
      ref={containerRef}
      aria-label="Hero #SBWrap2026"
      className="relative h-[245vh] bg-[#0B1622] text-[#F8FAFC] overflow-x-clip"
    >
      {/* Top Editorial Bar */}
      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 pt-6 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-400">
            Soekabahasa
          </span>
          <span className="hidden h-3 w-px bg-white/20 sm:inline-block" />
          <span className="hidden text-xs tracking-wide text-slate-400 sm:inline-block">
            Editions · Wrap &apos;26
          </span>
        </div>
        <a
          href="#cek-wrap"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm transition hover:border-sky-400/50 hover:bg-white/10"
        >
          <span>Cek Wrap Kamu</span>
          <span aria-hidden="true">→</span>
        </a>
      </header>

      {/* LAYER BELAKANG: Sticky Centered Typography (inspired by kolase_reference.mp4 & Shopify Editions) */}
      <div className="sticky top-0 z-10 flex h-screen flex-col items-center justify-center px-6 text-center pointer-events-none">
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="max-w-4xl"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-400 sm:text-xs">
            Soekabahasa Editions · 2023–2026
          </p>
          <h1 className="font-serif text-[3.5rem] leading-[0.95] tracking-[-0.02em] text-white sm:text-8xl md:text-[9.5rem] select-none">
            #SBWrap2026
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
            <span className="font-serif italic text-lg text-white sm:text-xl">
              The Polyglot Renaissance
            </span>{" "}
            — 477 jiwa, 1.115 pendaftaran, 39 pertemuan yang selalu jadi tempat pulang.
          </p>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-slate-400">
          <span>Scroll untuk menjelajah</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-400" />
        </div>
      </div>

      {/* LAYER DEPAN: Scrolling Parallax Photo Collage */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1440px]">
        {HERO_PHOTOS.map((photo) => (
          <ParallaxPhotoCard
            key={photo.src}
            photo={photo}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Bottom smooth gradient transition into editorial light body */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-[#FBFBF9]" />
    </section>
  );
}

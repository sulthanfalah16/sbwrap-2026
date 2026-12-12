"use client";

import { ArrowUp, Layers } from "lucide-react";

function InstagramGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer2027({
  isStaged = false,
  onUnlockAll,
  onBackTop,
}: {
  isStaged?: boolean;
  onUnlockAll?: () => void;
  onBackTop?: () => void;
}) {
  return (
    <footer
      id="menuju-2027"
      className={`relative scroll-mt-16 overflow-hidden bg-[#080a11] px-4 py-12 sm:px-8 sm:py-20 ${
        isStaged ? "flex min-h-[calc(100dvh-68px)] flex-col justify-center" : ""
      }`}
    >
      {/* Full-Bleed Rotating Galaxy Video Backdrop */}
      <video
        src="/new-assets/chapter-5/galaxy.mp4"
        poster="/new-assets/chapter-5/galaxy-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      {/* Centered Rounded Cream Card + Overlapping Winged Renaissance Angel */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[36px] border-[2.5px] border-white bg-[#f6f2e9] p-7 text-[#3d0c0f] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.8)] sm:min-h-[470px] sm:rounded-[52px] sm:p-14 md:min-h-[520px] md:p-16">
          <div className="relative z-20 max-w-2xl pb-32 sm:pb-36 md:pb-36 lg:pb-12">
            <p className="font-secondary text-sm font-bold tracking-tight text-[#3d0c0f]/80 sm:text-base">
              CHAPTER VI · [MENUJU 2027]
            </p>
            <h2 className="font-primary mt-2 text-4xl leading-[0.98] text-[#3d0c0f] sm:text-6xl md:text-[4.85rem]">
              Kursi Januari 2027
              <br />
              Menunggumu.
            </h2>

            <p className="font-secondary mt-4 max-w-lg text-base leading-relaxed text-[#3d0c0f]/90 sm:text-xl">
              Baru sekali mampir atau sudah puluhan kali hadir, sampai jumpa di
              meja diskusi berikutnya. Bagikan kartumu dan tag{" "}
              <strong className="font-primary text-[#3d0c0f]">
                #SBWrap2026
              </strong>{" "}
              serta{" "}
              <strong className="font-primary text-[#3d0c0f]">
                @soekabahasa
              </strong>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              {isStaged && onUnlockAll && (
                <button
                  type="button"
                  onClick={onUnlockAll}
                  className="btn-black inline-flex items-center gap-2 px-6 py-3 text-xs sm:px-8 sm:py-4 sm:text-base"
                >
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>Buka Semua Chapter Sekaligus</span>
                </button>
              )}

              <a
                href="https://instagram.com/soekabahasa"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs transition sm:gap-2.5 sm:px-8 sm:py-4 sm:text-base ${
                  isStaged
                    ? "font-primary border-[1.5px] border-[#000000] bg-transparent text-[#000000] hover:bg-black/5"
                    : "btn-black"
                }`}
              >
                <InstagramGlyph className="h-4 w-4 shrink-0" />
                <span>@soekabahasa</span>
              </a>

              <button
                type="button"
                onClick={onBackTop}
                className="font-primary inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#000000] bg-transparent px-4 py-3 text-xs text-[#000000] transition hover:bg-black/5 sm:px-5 sm:py-4 sm:text-sm"
              >
                <ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Prolog</span>
              </button>
            </div>
          </div>

          {/* Winged Renaissance Angel Sculpture lowered half-body at Bottom-Right */}
          <img
            src="/new-assets/chapter-5/angel.webp"
            alt="Patung malaikat Renaissance Soekabahasa"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute bottom-0 -right-4 z-10 h-auto w-[195px] translate-y-[45%] select-none sm:-right-4 sm:w-[275px] sm:translate-y-[50%] md:-right-3 md:w-[330px] md:translate-y-[49%] lg:-right-2 lg:w-[385px] lg:translate-y-[46%]"
          />
        </div>
      </div>
    </footer>
  );
}

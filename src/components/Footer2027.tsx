"use client";

import { ArrowUp, MessageCircle } from "lucide-react";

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

export default function Footer2027() {
  return (
    <footer
      id="menuju-2027"
      className="scroll-mt-16 bg-[#08111D] pb-14 pt-6 text-white sm:pb-20 sm:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Full-Bleed Dawn of 2027 Renaissance Painting Card */}
        <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/25 p-6 shadow-2xl sm:min-h-[440px] sm:p-12">
          <img
            src="/art/dawn-2027.jpg"
            alt="Lukisan fajar 2027 dengan dua cangkir kopi hangat di balkon klasik"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 block h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/65 to-[#08111D]/30" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="rounded-full border border-amber-300/35 bg-black/50 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-amber-200 backdrop-blur-md">
              Chapter VI · Dawn of MMXXVII
            </span>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-black/70"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Atas</span>
            </a>
          </div>

          <div className="relative z-10 mt-auto max-w-2xl pt-16">
            <h2 className="font-serif text-4xl leading-[1.02] tracking-tight text-white sm:text-6xl">
              Kursi Januari 2027 Menunggumu.
            </h2>
            <p className="mt-3 text-sm text-slate-200 sm:text-base">
              Baru sekali mampir atau sudah 30x hadir — sampai jumpa di meja
              berikutnya. Tag{" "}
              <strong className="text-amber-300">#SBWrap2026</strong> &amp;{" "}
              <strong className="text-white">@soekabahasa</strong>!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://instagram.com/soekabahasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-amber-200 sm:text-sm"
              >
                <InstagramGlyph className="h-4 w-4" />
                <span>@soekabahasa</span>
              </a>
              <a
                href="https://instagram.com/soekabahasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#08111D]/80 px-5 py-3 text-xs font-bold text-white backdrop-blur-md transition hover:bg-[#08111D] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp Community</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-400 sm:flex-row">
          <span>Soekabahasa Editions · Wrap &apos;26 — The Polyglot Renaissance</span>
          <span>477 Jiwa · 1.115 Pendaftaran · 39 Pertemuan</span>
        </div>
      </div>
    </footer>
  );
}

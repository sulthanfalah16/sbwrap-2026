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
      className="border-t border-slate-200 bg-[#FBFBF9] py-20 text-slate-900 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs sm:p-12 md:p-16">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0284C7]">
            Bab 06 · Menuju 2027
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.06] tracking-tight text-slate-950 sm:text-6xl">
            Sampai Bertemu di Meja Pertama Januari 2027.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Entah kamu sudah datang 30 kali atau baru pernah duduk sekali di
            akhir 2026, selalu ada kursi kosong menunggumu di meetup berikutnya.
            Bagikan kartumu dengan tagar{" "}
            <span className="font-semibold text-slate-950">#SBWrap2026</span>{" "}
            dan ajak temanmu bergabung!
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="https://instagram.com/soekabahasa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1622] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <InstagramGlyph className="h-4 w-4" />
              <span>Instagram @soekabahasa</span>
            </a>
            <a
              href="https://instagram.com/soekabahasa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 text-[#10B981]" />
              <span>Gabung WhatsApp Community</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Kembali ke Atas</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            <span className="font-semibold text-slate-800">
              Soekabahasa Editions · Wrap &apos;26
            </span>{" "}
            — The Polyglot Renaissance (Agu 2023 – Nov 2026)
          </p>
          <p>
            477 peserta unik · 1.115 pendaftaran · 39 pertemuan · Data
            ter-anonymize dengan SHA-256
          </p>
        </div>
      </div>
    </footer>
  );
}

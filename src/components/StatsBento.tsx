"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { SummaryData } from "@/types/wrap";

function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const duration = 850;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace(".", ",")
      : Math.round(display).toLocaleString("id-ID");

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

const ERA_BADGES: Record<number, { title: string; highlight: string }> = {
  2023: { title: "Fondasi Tiga Meja", highlight: "54,7% kembali lagi" },
  2024: { title: "12 Bulan Tanpa Putus", highlight: "Peserta unik naik 3x" },
  2025: { title: "Rekor 399 Pendaftar", highlight: "Puncak 49 di Agu '25" },
  2026: { title: "Polyglot Renaissance", highlight: "63,7% wajah lama" },
};

const LANG_GLYPHS: Record<string, { glyph: string; native: string }> = {
  "English Intermediate": { glyph: "En", native: "Intermediate" },
  "English Beginner": { glyph: "Aa", native: "Beginner" },
  "English Advanced": { glyph: "Æ", native: "Advanced" },
  Japanese: { glyph: "あ", native: "日本語" },
  Mandarin: { glyph: "文", native: "中文" },
  German: { glyph: "Ä", native: "Deutsch" },
  Korean: { glyph: "한", native: "한국어" },
  French: { glyph: "Ç", native: "Français" },
  Esperanto: { glyph: "Ĝ", native: "Esperanto" },
  Sundanese: { glyph: "ᮞ", native: "Basa Sunda" },
  Javanese: { glyph: "ꦗ", native: "Basa Jawa" },
};

export default function StatsBento({ data }: { data: SummaryData }) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [langTab, setLangTab] = useState<"2026" | "all">("2026");

  const activeYear =
    data.yearly.find((y) => y.year === selectedYear) ?? data.yearly[3];
  const activeLanguages =
    langTab === "2026" ? data.languages2026 : data.languagesAllTime;
  const maxLangCount = Math.max(...activeLanguages.map((l) => l.count), 1);

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference * (1 - activeYear.returningPct / 100);

  return (
    <>
      {/* CHAPTER I — KILAS BALIK (RENAISSANCE SALON MURAL + VISUAL DIAL) */}
      <section
        id="kilas-balik"
        className="renaissance-paper scroll-mt-16 mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24"
      >
        {/* Editorial Chapter Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B47814]">
              Chapter I · 2023—2026
            </p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">
              Rumah yang Selalu Didatangi Pulang.
            </h2>
          </div>
          <p className="font-serif italic text-lg text-slate-600 sm:text-xl">
            Empat tahun dalam satu kanvas.
          </p>
        </div>

        {/* Cinematic Renaissance Salon Painting + Overlaid Glass Stat Monuments */}
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-stone-300/80 bg-[#08111D] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)]">
          <div className="relative h-[300px] w-full sm:h-[430px] md:h-[480px]">
            <img
              src="/art/salon-gathering.jpg"
              alt="Lukisan arsitektur salon perpustakaan dan meja kopi hangat bergaya Renaissance"
              loading="eager"
              decoding="async"
              className="block h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/35 to-transparent" />

            <span className="absolute top-4 right-4 rounded-full border border-amber-200/30 bg-[#08111D]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md">
              I · The Salon of Voices
            </span>
          </div>

          {/* 4 Sculptural KPI Monuments Docked Inside the Frame */}
          <div className="relative z-10 -mt-12 grid grid-cols-2 gap-2.5 p-3 sm:-mt-20 sm:gap-4 sm:p-6 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/15 bg-[#08111D]/88 p-4 text-white backdrop-blur-xl sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
                Pendaftaran
              </p>
              <p className="mt-1.5 font-serif text-4xl leading-none sm:text-5xl">
                <AnimatedNumber value={data.meta.totalRegistrations} />
              </p>
              <p className="mt-2 text-[11px] text-slate-300">
                1.045 Inti · 70 Samp
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#08111D]/88 p-4 text-white backdrop-blur-xl sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                Peserta Unik
              </p>
              <p className="mt-1.5 font-serif text-4xl leading-none sm:text-5xl">
                <AnimatedNumber value={data.meta.totalParticipants} />
              </p>
              <p className="mt-2 text-[11px] text-slate-300">
                48 Loyal · 131 Repeat
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#08111D]/88 p-4 text-white backdrop-blur-xl sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                Pertemuan
              </p>
              <p className="mt-1.5 font-serif text-4xl leading-none sm:text-5xl">
                <AnimatedNumber value={data.meta.totalEvents} />
              </p>
              <p className="mt-2 text-[11px] text-slate-300">
                35 Inti · 4 Sampingan
              </p>
            </div>

            <div className="rounded-2xl border border-amber-300/35 bg-gradient-to-br from-amber-400/20 to-[#08111D]/90 p-4 text-white backdrop-blur-xl sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-200">
                Wajah Lama &apos;26
              </p>
              <p className="mt-1.5 font-serif text-4xl leading-none text-amber-200 sm:text-5xl">
                <AnimatedNumber value={63.7} decimals={1} suffix="%" />
              </p>
              <p className="mt-2 text-[11px] text-amber-100/80">
                25% → 54% → 60% → 64%
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 4-Year Visual Stage (Minimal Text, Visual Ring + Columns) */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-3xl border border-stone-300/80 bg-white p-5 shadow-xs sm:p-8 lg:grid-cols-12">
          {/* Left: Interactive Columns */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Pilih Tahun
              </span>
              <div className="flex gap-1.5">
                {data.yearly.map((y) => (
                  <button
                    key={y.year}
                    type="button"
                    onClick={() => setSelectedYear(y.year)}
                    className={`rounded-full px-3 py-1 text-xs font-bold tabular-nums transition ${
                      y.year === selectedYear
                        ? "bg-[#08111D] text-amber-300"
                        : "bg-stone-100 text-slate-600 hover:bg-stone-200"
                    }`}
                  >
                    {y.year}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-4 items-end gap-3 sm:gap-5">
              {data.yearly.map((y) => {
                const heightPct = Math.round((y.registrations / 420) * 100);
                const active = y.year === selectedYear;
                return (
                  <button
                    key={y.year}
                    type="button"
                    onClick={() => setSelectedYear(y.year)}
                    className="group flex flex-col items-center focus:outline-none"
                  >
                    <span
                      className={`mb-1.5 font-serif text-xl sm:text-2xl tabular-nums ${
                        active ? "text-[#08111D]" : "text-slate-400"
                      }`}
                    >
                      {y.registrations}
                    </span>
                    <div className="flex h-36 w-full items-end rounded-2xl bg-stone-100 p-1.5 sm:h-44">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-xl transition-all duration-500 ${
                          active
                            ? "bg-gradient-to-t from-[#08111D] to-[#0284C7]"
                            : "bg-stone-300 group-hover:bg-stone-400"
                        }`}
                      />
                    </div>
                    <span
                      className={`mt-2.5 text-xs font-bold tabular-nums sm:text-sm ${
                        active ? "text-slate-950" : "text-slate-500"
                      }`}
                    >
                      {y.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Visual Returning Ring Gauge */}
          <div className="flex items-center justify-between gap-5 rounded-2xl bg-[#08111D] p-5 text-white sm:p-6 lg:col-span-5">
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-serif text-2xl text-amber-300 tabular-nums">
                  {activeYear.returningPct.toFixed(1).replace(".", ",")}%
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  Returning
                </span>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-amber-300/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                {activeYear.year} · {activeYear.eventsTotal} Acara
              </span>
              <h3 className="mt-1.5 font-serif text-2xl leading-tight text-white sm:text-3xl">
                {ERA_BADGES[activeYear.year]?.title}
              </h3>
              <p className="mt-1 text-xs text-sky-300">
                {ERA_BADGES[activeYear.year]?.highlight}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-3 text-xs">
                <div>
                  <span className="text-slate-400">Unik</span>
                  <p className="font-bold text-white tabular-nums">
                    {activeYear.uniqueParticipants} jiwa
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Avg / Inti</span>
                  <p className="font-bold text-white tabular-nums">
                    {activeYear.avgPerInti.toFixed(1).replace(".", ",")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER II — THE POLYGLOT RENAISSANCE (DARK PRUSSIAN GALLERY) */}
      <section
        id="bahasa"
        className="scroll-mt-16 bg-[#08111D] py-16 text-[#F8FAFC] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-sky-400">
                Chapter II · Peta Bahasa &amp; Kanal
              </p>
              <h2 className="mt-1.5 font-serif text-4xl leading-[1.02] tracking-tight text-white sm:text-6xl">
                The Polyglot Renaissance.
              </h2>
            </div>

            <div className="inline-flex self-start rounded-full border border-white/15 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setLangTab("2026")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  langTab === "2026"
                    ? "bg-amber-300 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                2026
              </button>
              <button
                type="button"
                onClick={() => setLangTab("all")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  langTab === "all"
                    ? "bg-amber-300 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                All-Time
              </button>
            </div>
          </div>

          {/* Visual Showcase: Astrolabe Oil Painting + Native Script Tiles */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Astrolabe Artwork Card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#101E30] lg:col-span-5">
              <div className="relative h-60 w-full sm:h-72 lg:h-80">
                <img
                  src="/art/polyglot-astrolabe.jpg"
                  alt="Lukisan astrolabe Renaissance dengan simbol bahasa dunia"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101E30] via-[#101E30]/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-[#08111D]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300 backdrop-blur-md">
                  II · Non-English Surge
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl text-slate-500 line-through tabular-nums sm:text-4xl">
                    24,8%
                  </span>
                  <span className="text-amber-300">→</span>
                  <span className="font-serif text-5xl text-amber-300 tabular-nums sm:text-6xl">
                    38,8%
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  Meja Non-English melonjak di 2026: <strong>German</strong>{" "}
                  debut setara Mandarin (26), <strong>Korean</strong> bangkit
                  (12), &amp; <strong>Esperanto</strong> hadir perdana.
                </p>

                {/* Acquisition Mini Podium */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Pintu Masuk Peserta Baru &apos;26
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <span className="font-mono text-[10px] text-pink-400">
                        #1 IG
                      </span>
                      <p className="font-serif text-2xl text-white tabular-nums">
                        49
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <span className="font-mono text-[10px] text-sky-300">
                        #2 Teman
                      </span>
                      <p className="font-serif text-2xl text-white tabular-nums">
                        40
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <span className="font-mono text-[10px] text-emerald-300">
                        #3 Threads
                      </span>
                      <p className="font-serif text-2xl text-white tabular-nums">
                        13{" "}
                        <span className="font-sans text-[10px] text-emerald-400">
                          2x↑
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Native Script Language Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
              {activeLanguages.map((item) => {
                const glyphInfo = LANG_GLYPHS[item.group] ?? {
                  glyph: item.group.slice(0, 2),
                  native: item.group,
                };
                const pct = Math.max((item.count / maxLangCount) * 100, 6);
                const isEnglish = item.group.startsWith("English");
                const isBreakout =
                  langTab === "2026" &&
                  (item.group === "German" ||
                    item.group === "Korean" ||
                    item.group === "Esperanto");

                return (
                  <div
                    key={`${langTab}-${item.group}`}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101E30] p-4 transition hover:border-amber-300/40"
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`font-serif text-3xl leading-none sm:text-4xl ${
                          isEnglish ? "text-slate-300" : "text-sky-300"
                        }`}
                      >
                        {glyphInfo.glyph}
                      </span>
                      <span className="font-serif text-2xl text-white tabular-nums sm:text-3xl">
                        {item.count}
                      </span>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-1">
                        <p className="truncate text-xs font-bold text-white sm:text-sm">
                          {item.group.replace("English ", "EN · ")}
                        </p>
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          {glyphInfo.native}
                        </span>
                        {isBreakout && (
                          <span className="rounded-full bg-pink-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-pink-300">
                            {item.group === "German" ? "Debut ★" : "Rise"}
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.55 }}
                          className={`h-full rounded-full ${
                            isEnglish ? "bg-amber-300" : "bg-sky-400"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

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
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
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

const YEAR_NOTES: Record<number, string> = {
  2023: "Tahun fondasi (Agu–Okt): 3 meetup awal dengan 54,7% cohort retention — separuh lebih terus kembali.",
  2024: "Tahun konsistensi penuh (Jan–Des): 12 meetup Inti, peserta unik naik 3x lipat menjadi 163 orang.",
  2025: "Rekor sepanjang masa: 399 pendaftaran, rata-rata 34,9/Inti, dan puncak 49 peserta di Agustus 2025.",
  2026: "The Polyglot Renaissance: 63,7% pendaftar adalah wajah lama & pangsa Non-English melonjak ke 38,8%.",
};

export default function StatsBento({ data }: { data: SummaryData }) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [langTab, setLangTab] = useState<"2026" | "all">("2026");

  const activeYearStat =
    data.yearly.find((y) => y.year === selectedYear) ?? data.yearly[3];

  const activeLanguages =
    langTab === "2026" ? data.languages2026 : data.languagesAllTime;
  const maxLangCount = Math.max(...activeLanguages.map((l) => l.count), 1);

  const maxAcqCount = Math.max(...data.acquisition2026.map((a) => a.count), 1);

  return (
    <>
      {/* BAB 01 — KILAS BALIK (2023–2026) */}
      <section
        id="kilas-balik"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0284C7]">
            Bab 01 · Kilas Balik 2023–2026
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-slate-900 sm:text-6xl">
            Rumah yang Selalu Didatangi Pulang.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Dari tiga meja kecil di akhir 2023 hingga 39 pertemuan di penghujung
            2026, Soekabahasa tumbuh bukan karena sekadar ramai—tapi karena orang
            yang datang memilih untuk kembali.
          </p>
        </div>

        {/* 4 Bento Stat Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Total Pendaftaran
            </p>
            <p className="mt-4 font-serif text-5xl tracking-tight text-slate-950">
              <AnimatedNumber value={data.meta.totalRegistrations} />
            </p>
            <p className="mt-3 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">1.045</span> Inti ·{" "}
              <span className="font-semibold text-slate-900">70</span> Sampingan
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Peserta Unik
            </p>
            <p className="mt-4 font-serif text-5xl tracking-tight text-slate-950">
              <AnimatedNumber value={data.meta.totalParticipants} />
            </p>
            <p className="mt-3 text-sm text-slate-600">
              <span className="font-semibold text-[#10B981]">
                {data.meta.segments.loyal5Plus}
              </span>{" "}
              Loyal 5x+ ·{" "}
              <span className="font-semibold text-slate-900">
                {data.meta.segments.repeat2to4}
              </span>{" "}
              Repeat 2–4x
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Total Acara
            </p>
            <p className="mt-4 font-serif text-5xl tracking-tight text-slate-950">
              <AnimatedNumber value={data.meta.totalEvents} />
            </p>
            <p className="mt-3 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">
                {data.meta.intiEvents}
              </span>{" "}
              Meetup Inti ·{" "}
              <span className="font-semibold text-slate-900">
                {data.meta.sampinganEvents}
              </span>{" "}
              Sampingan
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-[#0B1622] p-6 text-white shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              Pendaftar Lama 2026
            </p>
            <p className="mt-4 font-serif text-5xl tracking-tight text-white">
              <AnimatedNumber value={63.7} decimals={1} suffix="%" />
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Naik konsisten: 25,4% → 53,8% → 60,2% →{" "}
              <span className="font-semibold text-white">63,7%</span>
            </p>
          </div>
        </div>

        {/* Yearly Trajectory Interactive Timeline */}
        <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Jejak Tahunan (2023–2026)
              </p>
              <h3 className="mt-1.5 font-serif text-2xl text-slate-900 sm:text-3xl">
                Klik tahun untuk melihat detail pertumbuhan komunitas
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.yearly.map((y) => {
                const active = y.year === selectedYear;
                return (
                  <button
                    key={y.year}
                    type="button"
                    onClick={() => setSelectedYear(y.year)}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold tabular-nums transition ${
                      active
                        ? "bg-[#0B1622] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    {y.year}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 4 Year Comparative Bars */}
            <div className="grid grid-cols-4 items-end gap-3 sm:gap-5 lg:col-span-7">
              {data.yearly.map((y) => {
                const heightPct = Math.round((y.registrations / 420) * 100);
                const active = y.year === selectedYear;
                return (
                  <button
                    key={y.year}
                    type="button"
                    onClick={() => setSelectedYear(y.year)}
                    className="group flex flex-col items-center text-left focus:outline-none"
                  >
                    <span
                      className={`mb-2 font-mono text-xs font-semibold tabular-nums ${
                        active ? "text-[#0284C7]" : "text-slate-500"
                      }`}
                    >
                      {y.registrations}
                    </span>
                    <div className="flex h-44 w-full items-end rounded-xl bg-slate-100/80 p-1.5">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${heightPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className={`w-full rounded-lg transition-colors ${
                          active
                            ? "bg-[#0284C7]"
                            : "bg-slate-300 group-hover:bg-slate-400"
                        }`}
                      />
                    </div>
                    <span
                      className={`mt-3 text-sm font-bold tabular-nums ${
                        active ? "text-slate-950" : "text-slate-500"
                      }`}
                    >
                      {y.year}
                    </span>
                    <span className="text-[11px] text-slate-500 tabular-nums">
                      {y.uniqueParticipants} unik
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Year Detail Panel */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#F3F5F8] p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-slate-950 tabular-nums">
                    Tahun {activeYearStat.year}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs tabular-nums">
                    {activeYearStat.eventsTotal} Acara (
                    {activeYearStat.eventsInti} Inti
                    {activeYearStat.eventsSamp > 0
                      ? ` · ${activeYearStat.eventsSamp} Samp`
                      : ""}
                    )
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {YEAR_NOTES[activeYearStat.year]}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-5">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Rata-rata / Inti
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-950 tabular-nums">
                    {activeYearStat.avgPerInti.toFixed(1).replace(".", ",")}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Pendaftar Lama
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#0284C7] tabular-nums">
                    {activeYearStat.returningPct.toFixed(1).replace(".", ",")}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Cohort Baru
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-950 tabular-nums">
                    {activeYearStat.cohortSize} orang
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Cohort Retention (2x+)
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#10B981] tabular-nums">
                    {activeYearStat.cohortRetentionPct
                      .toFixed(1)
                      .replace(".", ",")}
                    %
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAB 02 — PETA BAHASA & AKUISISI 2026 */}
      <section
        id="bahasa"
        className="border-y border-slate-200/80 bg-[#F3F5F8] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#EC4899]">
                Bab 02 · Peta Bahasa &amp; Akuisisi 2026
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-slate-900 sm:text-6xl">
                The Polyglot Renaissance.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Di 2026, meja non-English melonjak dari{" "}
                <span className="font-semibold text-slate-900">24,8%</span>{" "}
                menjadi{" "}
                <span className="font-semibold text-[#0284C7]">38,8%</span>.
                Jerman debut langsung menyamai Mandarin, Korea bangkit kembali,
                dan Esperanto membuka meja perdananya.
              </p>
            </div>

            <div className="inline-flex self-start rounded-full border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setLangTab("2026")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  langTab === "2026"
                    ? "bg-[#0B1622] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Khusus 2026
              </button>
              <button
                type="button"
                onClick={() => setLangTab("all")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  langTab === "all"
                    ? "bg-[#0B1622] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All-Time (2023–2026)
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Language Distribution Bars */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-serif text-2xl text-slate-950">
                  {langTab === "2026"
                    ? "Distribusi Grup Bahasa 2026"
                    : "Distribusi Bahasa Sepanjang Masa"}
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Jumlah Pendaftar
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {activeLanguages.map((item) => {
                  const widthPct = Math.max(
                    (item.count / maxLangCount) * 100,
                    3
                  );
                  const isEnglish = item.group.startsWith("English");
                  const isBreakout =
                    langTab === "2026" &&
                    (item.group === "German" ||
                      item.group === "Korean" ||
                      item.group === "Esperanto");

                  return (
                    <div key={`${langTab}-${item.group}`}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-800">
                            {item.group}
                          </span>
                          {isBreakout && (
                            <span className="rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-semibold text-[#EC4899]">
                              {item.group === "German"
                                ? "Debut · #1 di Agu '26"
                                : item.group === "Korean"
                                ? "Comeback"
                                : "Debut"}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                          {item.count}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${widthPct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            isEnglish ? "bg-[#0B1622]" : "bg-[#0284C7]"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Polyglot Highlight + Acquisition Channel Shift */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-3xl bg-[#0B1622] p-6 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
                  Lonjakan Meja Non-English
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-4xl text-slate-400 line-through tabular-nums sm:text-5xl">
                    24,8%
                  </span>
                  <span className="text-slate-500">→</span>
                  <span className="font-serif text-5xl text-white tabular-nums sm:text-6xl">
                    38,8%
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Japanese memimpin kelompok non-Inggris (31), disusul Mandarin
                  (26) &amp; German (26) yang debut langsung mencetak rekor di
                  sesi Agustus 2026.
                </p>
              </div>

              <div className="flex-1 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Pergeseran Kanal Akuisisi 2026
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-slate-950">
                  Instagram menyalip kata teman
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Instagram (#1) menjadi pintu masuk utama peserta baru,
                  sementara Threads naik lebih dari 2x lipat (6 → 13).
                </p>

                <div className="mt-5 space-y-3">
                  {data.acquisition2026.map((acq, idx) => {
                    const pct = Math.max((acq.count / maxAcqCount) * 100, 4);
                    return (
                      <div key={acq.channel} className="flex items-center gap-3">
                        <span className="w-32 shrink-0 truncate text-xs font-medium text-slate-700">
                          {acq.channel}
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            style={{ width: `${pct}%` }}
                            className={`h-full rounded-full ${
                              idx === 0
                                ? "bg-[#EC4899]"
                                : idx === 2
                                ? "bg-[#0284C7]"
                                : "bg-slate-400"
                            }`}
                          />
                        </div>
                        <span className="w-7 text-right font-mono text-xs font-semibold text-slate-800 tabular-nums">
                          {acq.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

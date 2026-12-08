"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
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

const LANGUAGE_CARDS_2026 = [
  {
    name: "English",
    native: "Beginner · Intermediate · Advanced",
    count: 167,
    description:
      "Terbagi dalam Beginner (54), Intermediate (71), dan Advanced (42) sepanjang 2026 sebagai meja diskusi utama.",
  },
  {
    name: "Japanese",
    native: "日本語",
    count: 31,
    description:
      "Meja Non-English terpopuler di 2026 dengan diskusi budaya, percakapan harian, dan komunitas penutur yang solid.",
  },
  {
    name: "Mandarin",
    native: "中文",
    count: 26,
    description:
      "Konsisten jadi favorit penutur lintas level di 2026 sejak tahun-tahun awal berdirinya Soekabahasa.",
  },
  {
    name: "German",
    native: "Deutsch · Debut 2026",
    count: 26,
    description:
      "Debut perdana di 2026 yang langsung melesat menyamai Mandarin sebagai salah satu meja Non-English teramai.",
  },
  {
    name: "Korean",
    native: "한국어",
    count: 12,
    description:
      "Bangkit aktif kembali di 2026 bersama antusiasme peserta baru maupun wajah lama pencinta bahasa Korea.",
  },
  {
    name: "French & Esperanto",
    native: "Français · Esperanto",
    count: 11,
    description:
      "French (7 pendaftar) serta debut perdana meja Esperanto (4 pendaftar) yang memperkaya keragaman bahasa 2026.",
  },
];

const LANGUAGE_CARDS_ALL_TIME = [
  {
    name: "English",
    native: "Beginner · Intermediate · Advanced",
    count: 662,
    description:
      "Total 2023-2026: Intermediate (283), Advanced (200), dan Beginner (179) menjadi fondasi pertemuan rutin.",
  },
  {
    name: "Japanese",
    native: "日本語",
    count: 88,
    description:
      "Total pendaftaran sepanjang masa terbanyak kedua, aktif hampir di setiap musim pertemuan Soekabahasa.",
  },
  {
    name: "Mandarin",
    native: "中文",
    count: 87,
    description:
      "Hanya terpaut 1 pendaftar dari Japanese sepanjang 2023-2026, menjaga nyala percakapan bahasa Mandarin.",
  },
  {
    name: "French",
    native: "Français",
    count: 35,
    description:
      "Hadir lintas tahun sejak masa awal komunitas untuk penutur bahasa Prancis berbagai tingkat kemahiran.",
  },
  {
    name: "German & Korean",
    native: "Deutsch (26) · 한국어 (17)",
    count: 43,
    description:
      "Dua meja dengan pertumbuhan tercepat di 2026 yang mendorong lonjakan porsi Non-English hingga 38,8%.",
  },
  {
    name: "Bahasa Daerah & Esperanto",
    native: "Sunda (7) · Esperanto (4) · Jawa (1)",
    count: 12,
    description:
      "Ruang eksplorasi unik dari bahasa nusantara hingga bahasa internasional Esperanto di meja Soekabahasa.",
  },
];

export default function StatsBento({
  data,
  mode = "both",
}: {
  data: SummaryData;
  mode?: "chapter1" | "chapter2" | "both";
}) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [langTab, setLangTab] = useState<"2026" | "all">("2026");

  const year2026 =
    data.yearly.find((y) => y.year === 2026) ??
    data.yearly[data.yearly.length - 1];
  const activeYear =
    data.yearly.find((y) => y.year === selectedYear) ?? year2026;
  const languageCards =
    langTab === "2026" ? LANGUAGE_CARDS_2026 : LANGUAGE_CARDS_ALL_TIME;

  const ringRadius = 50;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - activeYear.returningPct / 100);

  return (
    <>
      {/* =====================================================================
          CHAPTER I: [2023-2026] — RUMAH YANG SELALU DIDATANGI PULANG
         ===================================================================== */}
      {(mode === "both" || mode === "chapter1") && (
        <section id="kilas-balik" className="relative scroll-mt-16 bg-[#f6f2e9]">
          {/* Architectural Diorama Video + Torn Cream Paper Stage */}
          <div className="relative w-full overflow-hidden bg-[#1a130e]">
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
              <video
                src="/new-assets/chapter-1/diorama.mp4"
                poster="/new-assets/chapter-1/diorama-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent" />

              {/* Top-Left Chapter Badge */}
              <div className="relative z-20 mx-auto max-w-7xl px-5 pt-5 sm:px-10 sm:pt-9">
                <p className="font-secondary text-xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-3xl md:text-[34px]">
                  CHAPTER I
                </p>
                <p className="font-primary mt-0.5 text-xs text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-base">
                  [2023-2026]
                </p>
              </div>

              {/* Torn Cream Paper Bottom Overlay */}
              <img
                src="/new-assets/chapter-1/torn-paper.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 block h-auto w-full select-none"
              />
            </div>
          </div>

          {/* Centered Headline resting on the lower cream paper */}
          <div className="relative z-20 mx-auto -mt-14 max-w-4xl px-4 text-center sm:-mt-36 md:-mt-52 lg:-mt-64">
            <h2 className="font-primary text-5xl leading-[0.94] text-[#3d0c0f] sm:text-7xl md:text-[5.6rem]">
              Rumah
            </h2>
            <p className="font-secondary mt-1 text-[1.7rem] leading-[1.08] text-[#3d0c0f] sm:text-5xl md:text-[3.35rem]">
              yang selalu didatangi pulang
            </p>
            <p className="font-primary mt-3 text-sm text-[#3d0c0f] sm:mt-5 sm:text-lg">
              Empat tahun dalam satu kanvas
            </p>
          </div>

          {/* 2x2 Black Rounded Cards Grid */}
          <div className="mx-auto max-w-[820px] px-4 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-16">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">
              <article className="flex flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:p-9">
                <div>
                  <h3 className="font-primary text-lg text-white sm:text-xl">
                    Pertemuan
                  </h3>
                  <p className="font-primary mt-2 text-4xl leading-none text-white sm:text-5xl">
                    <AnimatedNumber value={data.meta.totalEvents} suffix=" Acara" />
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                    {data.meta.intiEvents} pertemuan inti bulanan dan{" "}
                    {data.meta.sampinganEvents} acara sampingan sejak Agustus
                    2023 hingga November 2026, rata-rata 30 peserta di tiap
                    acara inti.
                  </p>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:p-9">
                <div>
                  <h3 className="font-primary text-lg text-white sm:text-xl">
                    Teman Lama
                  </h3>
                  <p className="font-primary mt-2 text-4xl leading-none text-white sm:text-5xl">
                    <AnimatedNumber
                      value={year2026.returningPct}
                      decimals={1}
                      suffix="%"
                    />
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                    Proporsi wajah lama di 2026 melonjak dari 25,4% pada 2023.
                    Tercatat {data.meta.segments.loyal5Plus} member loyal hadir
                    5x lebih dan {data.meta.segments.repeat2to4} member kembali
                    2 hingga 4 kali.
                  </p>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:p-9">
                <div>
                  <h3 className="font-primary text-lg text-white sm:text-xl">
                    Pendaftar
                  </h3>
                  <p className="font-primary mt-2 text-4xl leading-none text-white sm:text-5xl">
                    <AnimatedNumber value={data.meta.totalRegistrations} />
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                    Total jejak pendaftaran sepanjang 2023 sampai 2026, tumbuh
                    dari 71 kursi di tahun perdana hingga ratusan kursi terisi
                    konsisten setiap tahunnya.
                  </p>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:p-9">
                <div>
                  <h3 className="font-primary text-lg text-white sm:text-xl">
                    Teman Baru
                  </h3>
                  <p className="font-primary mt-2 text-4xl leading-none text-white sm:text-5xl">
                    <AnimatedNumber
                      value={data.meta.totalParticipants}
                      suffix=" Jiwa"
                    />
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                    Keluarga besar penutur unik yang pernah duduk satu meja di
                    Soekabahasa, termasuk {year2026.newRegistrations} teman baru
                    yang pertama kali bergabung sepanjang 2026.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* Interactive Yearly Growth & Returning Ring Card */}
          <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-8 sm:pb-24">
            <div className="grid grid-cols-1 gap-6 rounded-[36px] border border-[#3d0c0f]/15 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-secondary whitespace-nowrap italic text-lg text-[#3d0c0f]">
                    Pilih Tahun Perjalanan
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 sm:flex">
                    {data.yearly.map((y) => (
                      <button
                        key={y.year}
                        type="button"
                        onClick={() => setSelectedYear(y.year)}
                        className={`font-primary rounded-full px-3.5 py-1.5 text-center text-xs tabular-nums transition ${
                          y.year === selectedYear
                            ? "bg-[#000000] text-white"
                            : "bg-[#f6f2e9] text-[#3d0c0f] hover:bg-[#3d0c0f]/10"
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
                          className={`font-primary mb-1.5 text-lg tabular-nums sm:text-2xl ${
                            active ? "text-[#3d0c0f]" : "text-[#3d0c0f]/45"
                          }`}
                        >
                          {y.registrations}
                        </span>
                        <div className="flex h-36 w-full items-end rounded-2xl bg-[#f6f2e9] p-1.5 sm:h-44">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full rounded-xl transition-all duration-500 ${
                              active
                                ? "bg-[#000000]"
                                : "bg-[#3d0c0f]/25 group-hover:bg-[#3d0c0f]/45"
                            }`}
                          />
                        </div>
                        <span
                          className={`font-primary mt-2.5 text-xs tabular-nums sm:text-sm ${
                            active ? "text-[#000000]" : "text-[#3d0c0f]/60"
                          }`}
                        >
                          {y.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-[28px] bg-[#000000] p-6 text-center text-white sm:flex-row sm:items-center sm:justify-between sm:text-left lg:col-span-5 lg:gap-4 xl:gap-5">
                <div className="relative flex h-32 w-32 shrink-0 items-center justify-center lg:h-28 lg:w-28 xl:h-32 xl:w-32">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke="#f6f2e9"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-primary text-2xl text-white tabular-nums lg:text-xl xl:text-2xl">
                      {activeYear.returningPct.toFixed(1).replace(".", ",")}%
                    </span>
                    <span className="font-secondary italic text-xs text-white/75">
                      Returning
                    </span>
                  </div>
                </div>

                <div className="w-full min-w-0 flex-1">
                  <span className="font-secondary inline-block whitespace-nowrap rounded-full bg-white/15 px-3 py-0.5 italic text-sm text-[#f6f2e9]">
                    {activeYear.year} · {activeYear.eventsTotal} Acara
                  </span>
                  <h3 className="font-primary mt-2 text-2xl leading-tight text-white lg:text-xl xl:text-2xl">
                    {ERA_BADGES[activeYear.year]?.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80">
                    {ERA_BADGES[activeYear.year]?.highlight}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-3 text-xs">
                    <div>
                      <span className="text-white/65">Unik</span>
                      <p className="font-primary text-white tabular-nums">
                        {activeYear.uniqueParticipants} jiwa
                      </p>
                    </div>
                    <div>
                      <span className="text-white/65">Avg / Inti</span>
                      <p className="font-primary text-white tabular-nums">
                        {activeYear.avgPerInti.toFixed(1).replace(".", ",")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          CHAPTER II: [PETA BAHASA DAN KANAL] — THE POLYGLOT RENAISSANCE
         ===================================================================== */}
      {(mode === "both" || mode === "chapter2") && (
        <section id="bahasa" className="relative scroll-mt-16">
          {/* Top Stage with Light Rays Video, Marble Bust, Vintage Mic & Black Banner */}
          <div className="relative overflow-hidden bg-[#efe8dc] pb-10 pt-7 sm:pb-14 sm:pt-10">
            <video
              src="/new-assets/chapter-2/rays.mp4"
              poster="/new-assets/chapter-2/rays-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Top-Left Chapter Badge */}
            <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-10">
              <p className="font-secondary text-xl font-bold tracking-tight text-[#3d0c0f] sm:text-3xl md:text-[34px]">
                CHAPTER II
              </p>
              <p className="font-primary mt-0.5 text-xs text-[#3d0c0f] sm:text-base">
                [PETA BAHASA DAN KANAL]
              </p>
            </div>

            {/* Bust + Microphone + Clouds + Title */}
            <div className="relative z-10 mx-auto mt-2 flex max-w-6xl flex-col items-center px-4 sm:-mt-4">
              <div className="relative flex w-full max-w-[780px] items-end justify-center pt-2">
                <img
                  src="/new-assets/chapter-2/clouds.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute bottom-2 left-1/2 w-[112%] max-w-[820px] -translate-x-1/2 select-none opacity-95"
                />
                <img
                  src="/new-assets/chapter-2/bust.webp"
                  alt="Patung klasik Polyglot Renaissance"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none relative z-10 h-auto w-[210px] select-none sm:w-[300px] md:w-[345px]"
                />
                <img
                  src="/new-assets/chapter-2/mic.webp"
                  alt="Mikrofon klasik diskusi bahasa"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute -bottom-6 right-[17%] z-20 h-auto w-[84px] select-none sm:-bottom-8 sm:right-[23%] sm:w-[122px] md:right-[25%] md:w-[138px]"
                />
              </div>

              <h2 className="font-primary relative z-30 -mt-14 text-center text-[2.15rem] leading-[0.95] text-[#3d0c0f] drop-shadow-[0_2px_16px_rgba(246,242,233,0.7)] sm:-mt-24 sm:text-6xl md:-mt-28 md:text-[5rem]">
                The Polyglot Renaissance
              </h2>
            </div>

            {/* Overlapping Black Horizontal Feature Banner */}
            <div className="relative z-30 mx-auto mt-5 max-w-6xl px-4 sm:mt-6 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-7 rounded-[34px] bg-[#000000] p-6 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] sm:rounded-[44px] sm:p-10 md:px-12 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="font-primary text-5xl leading-none text-white sm:text-6xl md:text-[4.4rem]">
                    <AnimatedNumber value={38.8} decimals={1} suffix="%" />
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                    Porsi pendaftar meja Non-English di 2026 melonjak dari 24,8%
                    berkat debut German, bangkitnya Korean, dan hadirnya
                    Esperanto.
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="mb-4 text-left text-base text-white/95 sm:text-xl lg:text-right">
                    Pintu Masuk Peserta Baru 2026
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    <div className="flex flex-col justify-center rounded-[24px] bg-[#f6f2e9] px-5 py-4 text-[#000000] sm:rounded-[28px] sm:px-6 sm:py-5">
                      <span className="font-primary text-xs text-[#3d0c0f]">
                        #1 Instagram
                      </span>
                      <span className="font-primary mt-0.5 text-xl text-[#000000] tabular-nums sm:text-2xl">
                        49 Peserta
                      </span>
                      <span className="text-xs text-[#3d0c0f]/80">
                        46,2% kanal utama
                      </span>
                    </div>

                    <div className="flex flex-col justify-center rounded-[24px] bg-[#f6f2e9] px-5 py-4 text-[#000000] sm:rounded-[28px] sm:px-6 sm:py-5">
                      <span className="font-primary text-xs text-[#3d0c0f]">
                        #2 Teman &amp; Kenalan
                      </span>
                      <span className="font-primary mt-0.5 text-xl text-[#000000] tabular-nums sm:text-2xl">
                        40 Peserta
                      </span>
                      <span className="text-xs text-[#3d0c0f]/80">
                        37,7% ajakan hangat
                      </span>
                    </div>

                    <div className="flex flex-col justify-center rounded-[24px] bg-[#f6f2e9] px-5 py-4 text-[#000000] sm:rounded-[28px] sm:px-6 sm:py-5">
                      <span className="font-primary text-xs text-[#3d0c0f]">
                        #3 Threads &amp; Sosmed
                      </span>
                      <span className="font-primary mt-0.5 text-xl text-[#000000] tabular-nums sm:text-2xl">
                        17 Peserta
                      </span>
                      <span className="text-xs text-[#3d0c0f]/80">
                        Threads naik 2x lipat
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Black Section with 2026/All-Time Toggle & 6 Cream Rounded Language Cards */}
          <div className="bg-[#000000] px-4 py-12 sm:px-8 sm:py-20">
            <div className="mx-auto mb-7 flex max-w-5xl items-center justify-between gap-3">
              <p className="font-secondary italic text-base text-[#f6f2e9]/85 sm:text-lg">
                Sebaran Pendaftar per Meja Bahasa
              </p>
              <div className="inline-flex rounded-full border border-white/25 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setLangTab("2026")}
                  className={`font-primary rounded-full px-4 py-1.5 text-xs transition ${
                    langTab === "2026"
                      ? "bg-[#f6f2e9] text-[#000000]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  2026
                </button>
                <button
                  type="button"
                  onClick={() => setLangTab("all")}
                  className={`font-primary rounded-full px-4 py-1.5 text-xs transition ${
                    langTab === "all"
                      ? "bg-[#f6f2e9] text-[#000000]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  All-Time
                </button>
              </div>
            </div>

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {languageCards.map((lang) => (
                <article
                  key={`${langTab}-${lang.name}`}
                  className="flex flex-col justify-between rounded-[36px] bg-[#f6f2e9] p-7 text-[#000000] shadow-lg sm:p-8"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-primary text-xl text-[#000000] sm:text-2xl">
                        {lang.name}
                      </h3>
                      <span className="font-primary shrink-0 text-lg text-[#3d0c0f] tabular-nums sm:text-xl">
                        {lang.count} Pendaftar
                      </span>
                    </div>
                    <p className="font-secondary mt-0.5 text-sm italic text-[#3d0c0f]">
                      {lang.native}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#000000]/85 sm:text-[15px]">
                      {lang.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

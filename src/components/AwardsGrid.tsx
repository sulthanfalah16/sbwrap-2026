"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Crown,
  Lock,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { AwardCategory } from "@/types/wrap";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

// Exact reveal order: 6 categories first, then final 3:
// 7. Rookie of the Year, 8. MVP 2026, 9. Soeka Legend (last)
const REVEAL_ORDER = [
  "unstoppable-streak",
  "polyglot-explorer",
  "level-up",
  "the-comeback",
  "early-bird",
  "soeka-socialite",
  "rookie-of-the-year",
  "mvp-2026",
  "soeka-legend",
];

const FINALE_IDS = new Set(["rookie-of-the-year", "mvp-2026", "soeka-legend"]);

function cleanText(text: string): string {
  return text.replace(/[–—]/g, "-").replace(/→/g, "ke");
}

export default function AwardsGrid({ awards }: { awards: AwardCategory[] }) {
  const orderedAwards = useMemo(() => {
    const byId = new Map(awards.map((a) => [a.id, a]));
    const sorted = REVEAL_ORDER.map((id) => byId.get(id)).filter(
      (a): a is AwardCategory => Boolean(a)
    );
    const remaining = awards.filter((a) => !REVEAL_ORDER.includes(a.id));
    return [...sorted, ...remaining];
  }, [awards]);

  const totalCount = orderedAwards.length;
  // Number of awards revealed so far (1..totalCount). Starts at 1 so Award I is ready on arrival.
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const currentAward = orderedAwards[activeIndex] ?? orderedAwards[0];
  const allRevealed = revealedCount >= totalCount;
  const isFinale = FINALE_IDS.has(currentAward?.id ?? "");
  const isGrandLegend = currentAward?.id === "soeka-legend";

  const handleRevealNext = () => {
    if (revealedCount < totalCount) {
      const nextIdx = revealedCount;
      setRevealedCount(revealedCount + 1);
      setActiveIndex(nextIdx);
    } else if (activeIndex < totalCount - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleRevealAll = () => {
    setRevealedCount(totalCount);
    setActiveIndex(totalCount - 1);
  };

  const handleReset = () => {
    setRevealedCount(1);
    setActiveIndex(0);
  };

  const handleSelectPlaque = (idx: number) => {
    if (idx < revealedCount) {
      setActiveIndex(idx);
    } else if (idx === revealedCount) {
      handleRevealNext();
    }
  };

  return (
    <section id="awarding" className="relative bg-[#f6f2e9]">
      {/* Top Visual Stage: Painted Renaissance Sky, Bronze Statue Holding Trophy & Torn Paper */}
      <div className="relative w-full overflow-hidden bg-[#d8cfc4]">
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
          <img
            src="/new-assets/chapter-3/sky.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Top-Left Chapter Badge */}
          <div className="relative z-20 mx-auto max-w-7xl px-5 pt-5 sm:px-10 sm:pt-9">
            <p className="font-secondary text-xl font-bold tracking-tight text-[#3d0c0f] sm:text-3xl md:text-[34px]">
              CHAPTER IV
            </p>
            <p className="font-primary mt-0.5 text-xs text-[#3d0c0f] sm:text-base">
              [HALL OF FAME]
            </p>
          </div>

          {/* Bronze Statue Holding Golden Trophy */}
          <img
            src="/new-assets/chapter-3/statue-trophy.webp"
            alt="Patung perunggu mengangkat piala apresiasi Soekabahasa"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-cover object-center"
          />

          {/* Torn Cream Paper Bottom Edge */}
          <img
            src="/new-assets/chapter-3/torn-bottom.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 block h-auto w-full select-none"
          />
        </div>
      </div>

      {/* Centered Headline over the lower cream torn paper */}
      <div className="relative z-30 mx-auto -mt-9 max-w-4xl px-4 text-center sm:-mt-20 md:-mt-28 lg:-mt-32">
        <h2 className="font-primary text-4xl leading-[0.95] text-[#3d0c0f] sm:text-6xl md:text-[4.8rem]">
          9 Kategori Apresiasi
        </h2>
        <p className="font-secondary mt-2 text-sm italic text-[#3d0c0f]/80 sm:mt-3 sm:text-lg">
          Buka plakat emas satu per satu hingga puncak Soeka Legend.
        </p>
      </div>

      {/* FIXED-HEIGHT AWARDING CEREMONY STAGE (No page height shifts during 1-by-1 reveal) */}
      <div className="relative z-30 mx-auto max-w-6xl px-4 pb-14 pt-7 sm:px-8 sm:pb-20 sm:pt-10">
        {/* Top Progress & Ceremony Controls */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c59633]/35 bg-[#efe7d6] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#fae39c] via-[#d9a438] to-[#9b6a14] text-[#2a1205] shadow-xs">
              <Award className="h-4 w-4" />
            </span>
            <div>
              <p className="font-primary text-xs text-[#3d0c0f] sm:text-sm">
                Plakat Terbuka: {revealedCount} / {totalCount}
              </p>
              <p className="font-secondary text-xs italic text-[#3d0c0f]/75">
                {allRevealed
                  ? "Seluruh 9 plakat emas Hall of Fame 2026 telah terbuka"
                  : revealedCount >= totalCount - 3
                    ? "Memasuki 3 Besar Puncak Penganugerahan"
                    : "Klik untuk membuka kategori berikutnya"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!allRevealed ? (
              <button
                type="button"
                onClick={handleRevealAll}
                className="font-primary rounded-full border border-[#3d0c0f]/25 bg-white/80 px-3.5 py-1.5 text-xs text-[#3d0c0f] transition hover:bg-white"
              >
                Buka Semua
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="font-primary inline-flex items-center gap-1.5 rounded-full border border-[#3d0c0f]/25 bg-white/80 px-3.5 py-1.5 text-xs text-[#3d0c0f] transition hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi</span>
              </button>
            )}
          </div>
        </div>

        {/* Main 2-Column Fixed-Height Ceremony Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT / PRIMARY: Fixed-Height Renaissance Gold Plate Spotlight */}
          <div className="lg:col-span-7">
            <div className="relative h-[530px] overflow-hidden rounded-[34px] border-[3px] border-[#f9e7a8] bg-gradient-to-br from-[#f8e39e] via-[#dfb14d] to-[#b57c1c] p-1.5 shadow-[0_28px_70px_-20px_rgba(88,52,8,0.6)] sm:h-[490px] sm:rounded-[40px] sm:p-2">
              {/* Engraved Inner Bevel Frame */}
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#5e3807]/35 bg-gradient-to-b from-[#fff1be]/95 via-[#ecc66e]/95 to-[#cfa03c]/95 p-5 text-[#261106] sm:rounded-[32px] sm:p-7">
                {/* Subtle Metallic Diagonal Sheen */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/35 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#7c4d08]/20 blur-2xl" />

                {/* Corner Renaissance Filigree Brackets */}
                <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#6b4209]/55" />
                <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#6b4209]/55" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#6b4209]/55" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#6b4209]/55" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAward.id}
                    initial={{ opacity: 0, rotateX: 12, scale: 0.97 }}
                    animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateX: -8, scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex min-h-0 flex-1 flex-col justify-between"
                  >
                    {/* Header: Roman Order + Finale Badge */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-secondary inline-flex items-center gap-1.5 rounded-full border border-[#5e3807]/30 bg-[#2b1407]/10 px-3 py-0.5 text-xs font-bold italic text-[#3d1b06] sm:text-sm">
                          {isGrandLegend ? (
                            <Crown className="h-3.5 w-3.5 text-[#5a2b04]" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5 text-[#5a2b04]" />
                          )}
                          <span>
                            Plakat {ROMAN[activeIndex] ?? activeIndex + 1} / IX
                          </span>
                        </span>

                        {isFinale && (
                          <span className="font-primary rounded-full bg-[#241005] px-3 py-1 text-[10px] tracking-wide text-[#fae39c] uppercase sm:text-[11px]">
                            {isGrandLegend
                              ? "Grand Finale"
                              : "3 Besar Puncak"}
                          </span>
                        )}
                      </div>

                      <h3 className="font-primary mt-3 text-3xl leading-[1.02] text-[#1e0b03] sm:text-4xl">
                        {currentAward.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#3a1a07]/85 sm:text-sm">
                        {cleanText(currentAward.criteria)}
                      </p>
                    </div>

                    {/* Engraved Dark-Obsidian & Gold Winner Nameplates */}
                    <div className="my-auto grid grid-cols-1 gap-2 py-3 sm:grid-cols-2 sm:gap-2.5">
                      {currentAward.winners.map((winner) => (
                        <div
                          key={`${currentAward.id}-${winner.name}`}
                          className={`rounded-2xl border border-[#f5da88]/55 bg-[#1b0e05] px-4 py-2.5 text-white shadow-md ${
                            currentAward.winners.length === 1
                              ? "sm:col-span-2 sm:py-4"
                              : ""
                          }`}
                        >
                          <p className="font-primary text-base leading-tight text-[#fae39c] sm:text-lg">
                            {winner.name}
                          </p>
                          <p className="font-secondary mt-0.5 text-xs italic text-[#f6f2e9]/85 sm:text-sm">
                            {cleanText(winner.metric)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Shortlist Footer */}
                    <div className="border-t border-[#5e3807]/25 pt-2.5">
                      {currentAward.shortlist.length > 0 ? (
                        <>
                          <p className="font-primary text-[10px] uppercase tracking-wider text-[#4d2608]/80">
                            Nominasi Teratas
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[#2a1205]/90">
                            {currentAward.shortlist.map(cleanText).join(" · ")}
                          </p>
                        </>
                      ) : (
                        <p className="font-secondary text-xs italic text-[#3a1a07]/75">
                          Penghargaan resmi Soekabahasa Hall of Fame 2026
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Stage Controls inside the Fixed-Height Gold Plate */}
                <div className="relative z-10 mt-3 flex items-center justify-between gap-2 border-t border-[#5e3807]/25 pt-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                    className="font-primary inline-flex items-center gap-1 rounded-full border border-[#3a1a07]/30 bg-white/45 px-3.5 py-2 text-xs text-[#261106] transition hover:bg-white/75 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Sebelumnya</span>
                  </button>

                  {revealedCount < totalCount ? (
                    <button
                      type="button"
                      onClick={handleRevealNext}
                      className="font-primary inline-flex items-center gap-1.5 rounded-full bg-[#1a0b04] px-5 py-2.5 text-xs text-[#fae39c] shadow-md transition hover:bg-[#2d1407] sm:px-6 sm:text-sm"
                    >
                      <span>
                        Buka Plakat {ROMAN[revealedCount] ?? revealedCount + 1}
                      </span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : activeIndex < totalCount - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(activeIndex + 1)}
                      className="font-primary inline-flex items-center gap-1.5 rounded-full bg-[#1a0b04] px-5 py-2.5 text-xs text-[#fae39c] shadow-md transition hover:bg-[#2d1407] sm:px-6 sm:text-sm"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <span className="font-secondary inline-flex items-center gap-1.5 rounded-full bg-[#1a0b04] px-4 py-2 text-xs italic text-[#fae39c]">
                      <Crown className="h-3.5 w-3.5" />
                      <span>Puncak Soeka Legend</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / TRAY: Fixed 9-Plaque Index (All 9 slots always present, constant height) */}
          <div className="lg:col-span-5">
            <div className="grid h-full grid-cols-3 gap-2.5 sm:gap-3">
              {orderedAwards.map((award, idx) => {
                const isRevealed = idx < revealedCount;
                const isCurrent = idx === activeIndex;
                const isNextToUnlock = idx === revealedCount;
                const isTop3Finale = idx >= totalCount - 3;

                return (
                  <button
                    key={award.id}
                    type="button"
                    onClick={() => handleSelectPlaque(idx)}
                    disabled={!isRevealed && !isNextToUnlock}
                    className={`relative flex min-h-[112px] flex-col justify-between rounded-2xl border p-3 text-left transition sm:min-h-[148px] sm:p-3.5 ${
                      isCurrent
                        ? "border-[#fae39c] bg-gradient-to-br from-[#f8e39e] via-[#dfb14d] to-[#b57c1c] text-[#1e0b03] shadow-[0_12px_28px_-10px_rgba(181,124,28,0.75)] ring-2 ring-[#1e0b03]"
                        : isRevealed
                          ? "border-[#c59633]/60 bg-gradient-to-br from-[#f5df9c]/85 to-[#d7a440]/85 text-[#261106] hover:brightness-105"
                          : isNextToUnlock
                            ? "border-dashed border-[#b57c1c] bg-[#efe5cf] text-[#3d0c0f] hover:bg-[#eadab8]"
                            : "cursor-not-allowed border-[#3d0c0f]/15 bg-[#e7decb]/70 text-[#3d0c0f]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-secondary text-xs font-bold italic ${
                          isCurrent || isRevealed
                            ? "text-[#3a1a07]"
                            : "text-[#3d0c0f]/55"
                        }`}
                      >
                        {ROMAN[idx]}
                      </span>

                      {isRevealed ? (
                        isTop3Finale ? (
                          <Crown className="h-3.5 w-3.5 shrink-0 text-[#5a2b04]" />
                        ) : (
                          <Award className="h-3.5 w-3.5 shrink-0 text-[#5a2b04]" />
                        )
                      ) : (
                        <Lock
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isNextToUnlock
                              ? "text-[#9b6a14]"
                              : "text-[#3d0c0f]/35"
                          }`}
                        />
                      )}
                    </div>

                    {isRevealed ? (
                      <div className="mt-2">
                        <p className="font-primary line-clamp-2 text-[11px] leading-tight sm:text-xs">
                          {award.title}
                        </p>
                        <p className="mt-1 truncate text-[10px] font-medium opacity-80">
                          {award.winners[0]?.name}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2">
                        <p className="font-primary line-clamp-2 text-[11px] leading-tight sm:text-xs">
                          {isNextToUnlock
                            ? "Siap Dibuka"
                            : isTop3Finale
                              ? "Puncak"
                              : "Terkunci"}
                        </p>
                        <p className="font-secondary mt-0.5 text-[10px] italic opacity-75">
                          {isNextToUnlock ? "Klik untuk buka" : "Menunggu giliran"}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

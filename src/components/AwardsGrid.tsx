"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

// Deterministic radial sparkle trajectories for gacha reveal burst
const NORMAL_SPARKLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 110 + (i % 3) * 42;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.78),
    size: i % 2 === 0 ? 9 : 6,
    delay: (i % 4) * 0.03,
    rotate: i * 32,
  };
});

const LEGEND_SPARKLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 120 + (i % 4) * 48;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.82),
    size: i % 3 === 0 ? 12 : i % 2 === 0 ? 8 : 6,
    delay: (i % 5) * 0.025,
    rotate: i * 24,
    isStar: i % 3 === 0,
  };
});

function cleanText(text: string): string {
  return text.replace(/[–—]/g, "-").replace(/→/g, "ke");
}

function RoyalCrownOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="sbCrownGold" x1="0" y1="0" x2="120" y2="56">
          <stop offset="0%" stopColor="#FFF7D1" />
          <stop offset="48%" stopColor="#F0C14B" />
          <stop offset="100%" stopColor="#9C650D" />
        </linearGradient>
      </defs>
      <path
        d="M14 44L8 18L34 30L60 8L86 30L112 18L106 44H14Z"
        fill="url(#sbCrownGold)"
        stroke="#4A2604"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect
        x="14"
        y="43"
        width="92"
        height="8"
        rx="4"
        fill="#2B1205"
        stroke="#FAE39C"
        strokeWidth="2"
      />
      <circle cx="60" cy="8" r="4.5" fill="#FFF7D1" stroke="#4A2604" strokeWidth="1.8" />
      <circle cx="8" cy="17" r="3.5" fill="#FFF7D1" stroke="#4A2604" strokeWidth="1.6" />
      <circle cx="112" cy="17" r="3.5" fill="#FFF7D1" stroke="#4A2604" strokeWidth="1.6" />
      <circle cx="60" cy="31" r="4" fill="#7D1119" stroke="#FFF7D1" strokeWidth="1.4" />
      <circle cx="38" cy="35" r="2.6" fill="#7D1119" stroke="#FFF7D1" strokeWidth="1.1" />
      <circle cx="82" cy="35" r="2.6" fill="#7D1119" stroke="#FFF7D1" strokeWidth="1.1" />
    </svg>
  );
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

  // Gacha reveal state
  const [revealPhase, setRevealPhase] = useState<"idle" | "charging" | "burst">(
    "idle"
  );
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [burstKey, setBurstKey] = useState<number>(0);

  const chargeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (chargeTimerRef.current) clearTimeout(chargeTimerRef.current);
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    chargeTimerRef.current = null;
    burstTimerRef.current = null;
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const currentAward = orderedAwards[activeIndex] ?? orderedAwards[0];
  const pendingAward =
    pendingIndex !== null ? orderedAwards[pendingIndex] : null;
  const allRevealed = revealedCount >= totalCount;
  const isFinale = FINALE_IDS.has(currentAward?.id ?? "");
  const isGrandLegend = currentAward?.id === "soeka-legend";
  const isPendingLegend = pendingAward?.id === "soeka-legend";
  const isPendingFinale = FINALE_IDS.has(pendingAward?.id ?? "");
  const isCharging = revealPhase === "charging";
  const isBursting = revealPhase === "burst";

  const triggerGachaReveal = (nextIdx: number) => {
    if (isCharging) return;
    clearTimers();

    const target = orderedAwards[nextIdx];
    const targetIsLegend = target?.id === "soeka-legend";
    const targetIsFinale = FINALE_IDS.has(target?.id ?? "");
    const chargeDuration = targetIsLegend ? 1250 : targetIsFinale ? 820 : 620;

    setPendingIndex(nextIdx);
    setRevealPhase("charging");

    chargeTimerRef.current = setTimeout(() => {
      setRevealedCount((prev) => Math.max(prev, nextIdx + 1));
      setActiveIndex(nextIdx);
      setPendingIndex(null);
      setBurstKey((k) => k + 1);
      setRevealPhase("burst");

      burstTimerRef.current = setTimeout(() => {
        setRevealPhase("idle");
      }, targetIsLegend ? 1500 : 1050);
    }, chargeDuration);
  };

  const handleRevealNext = () => {
    if (isCharging) return;
    if (revealedCount < totalCount) {
      triggerGachaReveal(revealedCount);
    } else if (activeIndex < totalCount - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (isCharging) return;
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleRevealAll = () => {
    clearTimers();
    setPendingIndex(null);
    setRevealedCount(totalCount);
    setActiveIndex(totalCount - 1);
    setBurstKey((k) => k + 1);
    setRevealPhase("burst");
    burstTimerRef.current = setTimeout(() => {
      setRevealPhase("idle");
    }, 1500);
  };

  const handleReset = () => {
    clearTimers();
    setPendingIndex(null);
    setRevealPhase("idle");
    setRevealedCount(1);
    setActiveIndex(0);
  };

  const handleSelectPlaque = (idx: number) => {
    if (isCharging) return;
    if (idx < revealedCount) {
      setActiveIndex(idx);
    } else if (idx === revealedCount) {
      triggerGachaReveal(idx);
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
              {isGrandLegend ? (
                <Crown className="h-4 w-4" />
              ) : (
                <Award className="h-4 w-4" />
              )}
            </span>
            <div>
              <p className="font-primary text-xs text-[#3d0c0f] sm:text-sm">
                Plakat Terbuka: {revealedCount} / {totalCount}
              </p>
              <p className="font-secondary text-xs italic text-[#3d0c0f]/75">
                {isCharging
                  ? isPendingLegend
                    ? "Menyingkap mahkota Grand Finale Soeka Legend..."
                    : `Membuka segel Plakat ${ROMAN[pendingIndex ?? 0]}...`
                  : allRevealed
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
                disabled={isCharging}
                className="font-primary rounded-full border border-[#3d0c0f]/25 bg-white/80 px-3.5 py-1.5 text-xs text-[#3d0c0f] transition hover:bg-white disabled:opacity-50"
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
            <motion.div
              animate={
                isCharging
                  ? isPendingLegend
                    ? {
                        scale: [1, 1.022, 0.992, 1.03, 1],
                        rotate: [0, -0.7, 0.7, -0.9, 0.9, 0],
                      }
                    : {
                        scale: [1, 1.015, 0.995, 1.018, 1],
                        rotate: [0, -0.4, 0.4, 0],
                      }
                  : isBursting && isGrandLegend
                    ? { scale: [1.03, 0.995, 1] }
                    : { scale: 1, rotate: 0 }
              }
              transition={{
                duration: isCharging ? (isPendingLegend ? 0.5 : 0.4) : 0.45,
                repeat: isCharging ? Infinity : 0,
                ease: "easeInOut",
              }}
              className={`relative h-[530px] overflow-hidden rounded-[34px] border-[3px] p-1.5 transition-shadow duration-500 sm:h-[490px] sm:rounded-[40px] sm:p-2 ${
                isGrandLegend && !isCharging
                  ? "border-[#fff2b2] bg-gradient-to-br from-[#fff3ba] via-[#eab949] to-[#8f5209] shadow-[0_32px_90px_-14px_rgba(196,133,18,0.85)] ring-2 ring-[#7d1119]/40"
                  : "border-[#f9e7a8] bg-gradient-to-br from-[#f8e39e] via-[#dfb14d] to-[#b57c1c] shadow-[0_28px_70px_-20px_rgba(88,52,8,0.6)]"
              }`}
            >
              {/* Engraved Inner Bevel Frame */}
              <div
                className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border p-5 text-[#261106] sm:rounded-[32px] sm:p-7 ${
                  isGrandLegend && !isCharging
                    ? "border-[#6b3406]/55 bg-gradient-to-b from-[#fff7cc] via-[#f1c75b] to-[#c4831b]"
                    : "border-[#5e3807]/35 bg-gradient-to-b from-[#fff1be]/95 via-[#ecc66e]/95 to-[#cfa03c]/95"
                }`}
              >
                {/* Subtle Metallic Diagonal Sheen */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/35 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#7c4d08]/20 blur-2xl" />

                {/* Corner Renaissance Filigree Brackets */}
                <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#6b4209]/60" />
                <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#6b4209]/60" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#6b4209]/60" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#6b4209]/60" />

                {/* Continuous Royal Inner Halo for Soeka Legend */}
                {isGrandLegend && !isCharging && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: [0.35, 0.7, 0.35] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-2 rounded-[22px] border border-[#fff7d1]/75 sm:rounded-[26px]"
                  />
                )}

                {/* GACHA BURST EFFECTS: Flash + Metallic Shimmer Sweep + Sparkle Particles */}
                <AnimatePresence>
                  {isBursting && (
                    <motion.div
                      key={`burst-${burstKey}`}
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                    >
                      {/* Initial White-Gold Flash */}
                      <motion.div
                        initial={{ opacity: isGrandLegend ? 0.95 : 0.72 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: isGrandLegend ? 0.75 : 0.48 }}
                        className={`absolute inset-0 ${
                          isGrandLegend
                            ? "bg-[radial-gradient(circle_at_center,#ffffff_0%,#fff0a6_45%,rgba(125,17,25,0.28)_100%)]"
                            : "bg-[radial-gradient(circle_at_center,#ffffff_0%,#fae39c_55%,transparent_100%)]"
                        }`}
                      />

                      {/* Diagonal Metallic Gold Plate Shimmer Sweep */}
                      <motion.div
                        initial={{ x: "-130%" }}
                        animate={{ x: "230%" }}
                        transition={{
                          duration: isGrandLegend ? 0.9 : 0.65,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-y-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                      />

                      {/* Second Royal Shimmer Sweep exclusively for Soeka Legend */}
                      {isGrandLegend && (
                        <motion.div
                          initial={{ x: "-130%" }}
                          animate={{ x: "230%" }}
                          transition={{
                            duration: 0.95,
                            delay: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-y-0 w-1/3 -skew-x-24 bg-gradient-to-r from-transparent via-[#fff8cc]/80 to-transparent"
                        />
                      )}

                      {/* Radial Golden Sparkle Particles */}
                      <div className="absolute top-1/2 left-1/2">
                        {(isGrandLegend
                          ? LEGEND_SPARKLES
                          : NORMAL_SPARKLES
                        ).map((p) => (
                          <motion.span
                            key={p.id}
                            initial={{
                              x: 0,
                              y: 0,
                              scale: 0,
                              opacity: 1,
                              rotate: 0,
                            }}
                            animate={{
                              x: p.x,
                              y: p.y,
                              scale: [0, 1.35, 0.2],
                              opacity: [1, 1, 0],
                              rotate: p.rotate,
                            }}
                            transition={{
                              duration: isGrandLegend ? 1.15 : 0.78,
                              delay: p.delay,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ width: p.size, height: p.size }}
                            className={`absolute block ${
                              isGrandLegend && "isStar" in p && p.isStar
                                ? "rounded-xs bg-[#7d1119] ring-1 ring-[#fff7d1]"
                                : "rounded-full bg-[#fff8d6] shadow-[0_0_10px_rgba(255,244,180,0.95)]"
                            }`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* GACHA CHARGING OVERLAY: Sealed Renaissance Crest + Spinning Gold Rays */}
                <AnimatePresence>
                  {isCharging && (
                    <motion.div
                      key="gacha-charge"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden rounded-[26px] px-6 text-center sm:rounded-[30px] ${
                        isPendingLegend
                          ? "bg-[radial-gradient(circle_at_center,#4a0e14_0%,#1c0905_65%,#0d0402_100%)] text-[#fae39c]"
                          : "bg-[radial-gradient(circle_at_center,#3a2208_0%,#1b0e04_68%,#0f0702_100%)] text-[#fae39c]"
                      }`}
                    >
                      {/* Rotating Golden Light Rays */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: isPendingLegend ? 4.5 : 6,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="pointer-events-none absolute h-[460px] w-[460px] opacity-35"
                        style={{
                          background: isPendingLegend
                            ? "repeating-conic-gradient(from 0deg, rgba(255,240,168,0.65) 0deg 10deg, transparent 10deg 24deg)"
                            : "repeating-conic-gradient(from 0deg, rgba(250,227,156,0.5) 0deg 12deg, transparent 12deg 30deg)",
                        }}
                      />

                      {/* Pulsing Outer Aura Ring */}
                      <motion.div
                        animate={{
                          scale: [0.88, 1.18, 0.94, 1.24],
                          opacity: [0.35, 0.85, 0.45, 0.95],
                        }}
                        transition={{
                          duration: isPendingLegend ? 0.65 : 0.55,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={`pointer-events-none absolute h-44 w-44 rounded-full border-2 ${
                          isPendingLegend
                            ? "border-[#fff2b2] shadow-[0_0_55px_rgba(255,220,100,0.7)]"
                            : "border-[#e5b548]/80 shadow-[0_0_40px_rgba(229,181,72,0.55)]"
                        }`}
                      />

                      {/* Center Medallion / Royal Crown Seal */}
                      <motion.div
                        initial={{ scale: 0.72, rotate: -8 }}
                        animate={{
                          scale: isPendingLegend
                            ? [0.92, 1.12, 0.98, 1.16]
                            : [0.95, 1.08, 0.96],
                          rotate: isPendingLegend ? [-4, 4, -3, 3, 0] : [0, 0],
                        }}
                        transition={{
                          duration: isPendingLegend ? 0.55 : 0.45,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#fff3ba] bg-gradient-to-br from-[#fff1b5] via-[#dfa93b] to-[#8f560b] shadow-[0_0_45px_rgba(250,227,156,0.8)]"
                      >
                        {isPendingLegend ? (
                          <RoyalCrownOrnament className="w-16 drop-shadow-sm" />
                        ) : isPendingFinale ? (
                          <Crown className="h-11 w-11 text-[#241005]" />
                        ) : (
                          <Sparkles className="h-10 w-10 text-[#241005]" />
                        )}
                      </motion.div>

                      <p className="font-secondary relative z-10 mt-6 text-xs tracking-[0.22em] text-[#fae39c]/85 uppercase sm:text-sm">
                        {isPendingLegend
                          ? "Grand Finale · Mahkota Tertinggi"
                          : isPendingFinale
                            ? "3 Besar Puncak Apresiasi"
                            : "Membuka Segel Plakat Emas"}
                      </p>
                      <p className="font-primary relative z-10 mt-1.5 text-2xl text-white sm:text-3xl">
                        Plakat {ROMAN[pendingIndex ?? 0] ?? (pendingIndex ?? 0) + 1} / IX
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* REVEALED GOLD PLATE CONTENT */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAward.id}
                    initial={{
                      opacity: 0,
                      scale: isGrandLegend ? 0.88 : 0.94,
                      y: isGrandLegend ? 16 : 8,
                    }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -6 }}
                    transition={{
                      duration: isGrandLegend ? 0.48 : 0.34,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative z-10 flex min-h-0 flex-1 flex-col justify-between"
                  >
                    {/* Header: Roman Order + Crown Emblem (Soeka Legend) + Finale Badge */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-secondary inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold italic sm:text-sm ${
                            isGrandLegend
                              ? "border-[#7d1119]/45 bg-[#7d1119] text-[#fff3ba] shadow-xs"
                              : "border-[#5e3807]/30 bg-[#2b1407]/10 text-[#3d1b06]"
                          }`}
                        >
                          {isGrandLegend ? (
                            <Crown className="h-3.5 w-3.5 text-[#fae39c]" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5 text-[#5a2b04]" />
                          )}
                          <span>
                            Plakat {ROMAN[activeIndex] ?? activeIndex + 1} / IX
                          </span>
                        </span>

                        {isFinale && (
                          <span
                            className={`font-primary rounded-full px-3 py-1 text-[10px] tracking-wide uppercase sm:text-[11px] ${
                              isGrandLegend
                                ? "bg-[#241005] text-[#fff2b2] ring-1 ring-[#fff2b2]/60"
                                : "bg-[#241005] text-[#fae39c]"
                            }`}
                          >
                            {isGrandLegend
                              ? "Grand Finale"
                              : "3 Besar Puncak"}
                          </span>
                        )}
                      </div>

                      {/* Royal Crown Crest + Title Layout */}
                      {isGrandLegend ? (
                        <div className="mt-2.5 flex items-center gap-3.5 sm:mt-3 sm:gap-4">
                          <motion.div
                            initial={{ scale: 0.5, rotate: -14, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 16,
                              delay: 0.08,
                            }}
                            className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#6b3406]/45 bg-gradient-to-b from-[#3b0c10] to-[#1c0805] p-2 shadow-md sm:h-16 sm:w-20"
                          >
                            <RoyalCrownOrnament className="w-full" />
                          </motion.div>
                          <div className="min-w-0">
                            <h3 className="font-primary text-3xl leading-[0.98] text-[#1e0b03] sm:text-4xl">
                              {currentAward.title}
                            </h3>
                            <p className="mt-1 text-xs leading-snug text-[#3a1a07]/90 sm:text-sm">
                              {cleanText(currentAward.criteria)}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-primary mt-3 text-3xl leading-[1.02] text-[#1e0b03] sm:text-4xl">
                            {currentAward.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#3a1a07]/85 sm:text-sm">
                            {cleanText(currentAward.criteria)}
                          </p>
                        </>
                      )}
                    </div>

                    {/* Engraved Dark-Obsidian & Gold Winner Nameplates */}
                    <div className="my-auto grid grid-cols-1 gap-2 py-3 sm:grid-cols-2 sm:gap-2.5">
                      {currentAward.winners.map((winner, wIdx) => (
                        <motion.div
                          key={`${currentAward.id}-${winner.name}`}
                          initial={{ opacity: 0, y: 12, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 22,
                            delay: 0.08 + wIdx * 0.07,
                          }}
                          className={`rounded-2xl border px-4 py-2.5 text-white shadow-md ${
                            isGrandLegend
                              ? "border-[#fff2b2]/80 bg-gradient-to-r from-[#210a08] via-[#2c0e0c] to-[#1c0a04] sm:col-span-2 sm:py-4"
                              : `border-[#f5da88]/55 bg-[#1b0e05] ${
                                  currentAward.winners.length === 1
                                    ? "sm:col-span-2 sm:py-4"
                                    : ""
                                }`
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`font-primary leading-tight ${
                                isGrandLegend
                                  ? "text-xl text-[#fff3ba] sm:text-2xl"
                                  : "text-base text-[#fae39c] sm:text-lg"
                              }`}
                            >
                              {winner.name}
                            </p>
                            {isGrandLegend && (
                              <Crown className="h-5 w-5 shrink-0 text-[#f8d873]" />
                            )}
                          </div>
                          <p className="font-secondary mt-0.5 text-xs italic text-[#f6f2e9]/85 sm:text-sm">
                            {cleanText(winner.metric)}
                          </p>
                        </motion.div>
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
                    disabled={activeIndex === 0 || isCharging}
                    className="font-primary inline-flex items-center gap-1 rounded-full border border-[#3a1a07]/30 bg-white/45 px-3.5 py-2 text-xs text-[#261106] transition hover:bg-white/75 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Sebelumnya</span>
                  </button>

                  {revealedCount < totalCount ? (
                    <button
                      type="button"
                      onClick={handleRevealNext}
                      disabled={isCharging}
                      className={`font-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs shadow-md transition disabled:opacity-60 sm:px-6 sm:text-sm ${
                        revealedCount === totalCount - 1
                          ? "bg-gradient-to-r from-[#5a0d13] via-[#2b0907] to-[#1a0b04] text-[#fff3ba] ring-1 ring-[#fff2b2]/60 hover:brightness-110"
                          : "bg-[#1a0b04] text-[#fae39c] hover:bg-[#2d1407]"
                      }`}
                    >
                      {revealedCount === totalCount - 1 && (
                        <Crown className="h-4 w-4 text-[#fae39c]" />
                      )}
                      <span>
                        {revealedCount === totalCount - 1
                          ? "Buka Soeka Legend"
                          : `Buka Plakat ${ROMAN[revealedCount] ?? revealedCount + 1}`}
                      </span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : activeIndex < totalCount - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(activeIndex + 1)}
                      disabled={isCharging}
                      className="font-primary inline-flex items-center gap-1.5 rounded-full bg-[#1a0b04] px-5 py-2.5 text-xs text-[#fae39c] shadow-md transition hover:bg-[#2d1407] disabled:opacity-60 sm:px-6 sm:text-sm"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <span className="font-secondary inline-flex items-center gap-1.5 rounded-full bg-[#241005] px-4 py-2 text-xs italic text-[#fff3ba] ring-1 ring-[#fff2b2]/40">
                      <Crown className="h-3.5 w-3.5 text-[#fae39c]" />
                      <span>Puncak Soeka Legend</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT / TRAY: Fixed 9-Plaque Index (All 9 slots always present, constant height) */}
          <div className="lg:col-span-5">
            <div className="grid h-full grid-cols-3 gap-2.5 sm:gap-3">
              {orderedAwards.map((award, idx) => {
                const isRevealed = idx < revealedCount;
                const isCurrent = idx === activeIndex;
                const isNextToUnlock = idx === revealedCount;
                const isTop3Finale = idx >= totalCount - 3;
                const isLegendSlot = award.id === "soeka-legend";

                return (
                  <button
                    key={award.id}
                    type="button"
                    onClick={() => handleSelectPlaque(idx)}
                    disabled={isCharging || (!isRevealed && !isNextToUnlock)}
                    className={`relative flex min-h-[112px] flex-col justify-between rounded-2xl border p-3 text-left transition sm:min-h-[148px] sm:p-3.5 ${
                      isCurrent
                        ? isLegendSlot
                          ? "border-[#fff2b2] bg-gradient-to-br from-[#fff3ba] via-[#e9b644] to-[#8f5209] text-[#1e0b03] shadow-[0_14px_32px_-8px_rgba(196,133,18,0.85)] ring-2 ring-[#7d1119]"
                          : "border-[#fae39c] bg-gradient-to-br from-[#f8e39e] via-[#dfb14d] to-[#b57c1c] text-[#1e0b03] shadow-[0_12px_28px_-10px_rgba(181,124,28,0.75)] ring-2 ring-[#1e0b03]"
                        : isRevealed
                          ? "border-[#c59633]/60 bg-gradient-to-br from-[#f5df9c]/85 to-[#d7a440]/85 text-[#261106] hover:brightness-105"
                          : isNextToUnlock
                            ? isLegendSlot
                              ? "border-dashed border-[#7d1119] bg-[#f4e4c1] text-[#3d0c0f] hover:bg-[#edd7a6]"
                              : "border-dashed border-[#b57c1c] bg-[#efe5cf] text-[#3d0c0f] hover:bg-[#eadab8]"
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
                          <Crown
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isLegendSlot ? "text-[#7d1119]" : "text-[#5a2b04]"
                            }`}
                          />
                        ) : (
                          <Award className="h-3.5 w-3.5 shrink-0 text-[#5a2b04]" />
                        )
                      ) : isLegendSlot && isNextToUnlock ? (
                        <Crown className="h-3.5 w-3.5 shrink-0 text-[#7d1119]" />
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
                            ? isLegendSlot
                              ? "Buka Legend"
                              : "Siap Dibuka"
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

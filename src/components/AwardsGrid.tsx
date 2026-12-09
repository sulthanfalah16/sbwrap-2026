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

// Deterministic 4-point star & dust trajectories for crisp gacha burst
const NORMAL_SPARKLES = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 105 + (i % 3) * 46;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.78),
    size: i % 2 === 0 ? 15 : 8,
    delay: (i % 4) * 0.04,
    rotate: i * 30,
    isStar: i % 2 === 0,
  };
});

const LEGEND_SPARKLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 115 + (i % 4) * 48;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.82),
    size: i % 3 === 0 ? 18 : i % 2 === 0 ? 12 : 7,
    delay: (i % 5) * 0.035,
    rotate: i * 24,
    isStar: i % 3 !== 2,
    isRuby: i % 6 === 0,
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

function FourPointStar({
  className = "",
  fill = "#FFF8D6",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
        fill={fill}
      />
    </svg>
  );
}

function RenaissanceSunburstSvg({
  isLegend = false,
}: {
  isLegend?: boolean;
}) {
  const rayCount = isLegend ? 24 : 16;
  const rays = Array.from({ length: rayCount }, (_, i) => (i * 360) / rayCount);
  const gradId = isLegend ? "sbLegendRayGrad" : "sbGoldRayGrad";

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D1" stopOpacity="0.85" />
          <stop
            offset="45%"
            stopColor={isLegend ? "#F3C353" : "#E5B44A"}
            stopOpacity="0.32"
          />
          <stop offset="100%" stopColor="#E5B44A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {rays.map((deg, idx) => (
        <polygon
          key={deg}
          points={
            idx % 2 === 0
              ? "200,200 194,14 206,14"
              : "200,200 197,46 203,46"
          }
          fill={`url(#${gradId})`}
          transform={`rotate(${deg} 200 200)`}
        />
      ))}

      <circle
        cx="200"
        cy="200"
        r="128"
        stroke="#FAE39C"
        strokeOpacity={isLegend ? "0.38" : "0.24"}
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="200"
        cy="200"
        r="96"
        stroke="#FFF3BA"
        strokeOpacity={isLegend ? "0.45" : "0.28"}
        strokeWidth="1"
      />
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
  // Starts at 0 so Award I is also sealed until the user clicks "Buka Award I"
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  // Gacha reveal state
  const [revealPhase, setRevealPhase] = useState<"idle" | "charging" | "burst">(
    "idle"
  );
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [chargeDurationMs, setChargeDurationMs] = useState<number>(1200);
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

  const hasOpenedAny = revealedCount > 0 && activeIndex >= 0;
  const currentAward = hasOpenedAny ? orderedAwards[activeIndex] ?? null : null;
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
    const chargeMs = targetIsLegend ? 2100 : targetIsFinale ? 1550 : 1200;
    const burstMs = targetIsLegend ? 1900 : 1350;

    setChargeDurationMs(chargeMs);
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
      }, burstMs);
    }, chargeMs);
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
    }, 1800);
  };

  const handleReset = () => {
    clearTimers();
    setPendingIndex(null);
    setRevealPhase("idle");
    setRevealedCount(0);
    setActiveIndex(-1);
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
          Buka award satu per satu hingga puncak Soeka Legend.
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
                Award Terbuka: {revealedCount} / {totalCount}
              </p>
              <p className="font-secondary text-xs italic text-[#3d0c0f]/75">
                {isCharging
                  ? isPendingLegend
                    ? "Menyingkap mahkota Grand Finale Soeka Legend..."
                    : `Membuka segel Award ${ROMAN[pendingIndex ?? 0]}...`
                  : revealedCount === 0
                    ? "Semua award masih tersegel, klik Buka Award I untuk memulai"
                    : allRevealed
                      ? "Seluruh 9 award Hall of Fame 2026 telah terbuka"
                      : revealedCount >= totalCount - 3
                        ? "Memasuki 3 Besar Puncak Penganugerahan"
                        : "Klik untuk membuka award berikutnya"}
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
                        scale: [1, 1.016, 0.996, 1.022, 1],
                        rotate: [0, -0.45, 0.45, -0.55, 0.55, 0],
                      }
                    : {
                        scale: [1, 1.01, 0.997, 1.012, 1],
                        rotate: [0, -0.25, 0.25, 0],
                      }
                  : isBursting && isGrandLegend
                    ? { scale: [1.025, 0.996, 1] }
                    : { scale: 1, rotate: 0 }
              }
              transition={{
                duration: isCharging ? (isPendingLegend ? 0.75 : 0.65) : 0.55,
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

                {/* Continuous Royal Inner Halo for Soeka Legend */}
                {isGrandLegend && !isCharging && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: [0.35, 0.72, 0.35] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-2 rounded-[22px] border border-[#fff7d1]/75 sm:rounded-[26px]"
                  />
                )}

                {/* GACHA BURST EFFECTS: Soft Flash + Metallic Shimmer Sweep + Crisp 4-Point Star Particles */}
                <AnimatePresence>
                  {isBursting && (
                    <motion.div
                      key={`burst-${burstKey}`}
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                    >
                      {/* Initial White-Gold Radial Flash */}
                      <motion.div
                        initial={{ opacity: isGrandLegend ? 0.92 : 0.68 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: isGrandLegend ? 0.95 : 0.65 }}
                        className={`absolute inset-0 ${
                          isGrandLegend
                            ? "bg-[radial-gradient(circle_at_center,#ffffff_0%,#fff0a6_45%,rgba(125,17,25,0.22)_100%)]"
                            : "bg-[radial-gradient(circle_at_center,#ffffff_0%,#fae39c_52%,transparent_100%)]"
                        }`}
                      />

                      {/* Expanding Golden Shockwave Ring */}
                      <motion.div
                        initial={{ scale: 0.3, opacity: 0.85 }}
                        animate={{ scale: 2.4, opacity: 0 }}
                        transition={{
                          duration: isGrandLegend ? 1.1 : 0.8,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
                          isGrandLegend
                            ? "border-[#fff6c9]"
                            : "border-[#fae39c]/90"
                        }`}
                      />

                      {/* Diagonal Metallic Gold Plate Shimmer Sweep */}
                      <motion.div
                        initial={{ x: "-135%" }}
                        animate={{ x: "235%" }}
                        transition={{
                          duration: isGrandLegend ? 1.15 : 0.9,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-y-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                      />

                      {/* Second Royal Shimmer Sweep exclusively for Soeka Legend */}
                      {isGrandLegend && (
                        <motion.div
                          initial={{ x: "-135%" }}
                          animate={{ x: "235%" }}
                          transition={{
                            duration: 1.2,
                            delay: 0.36,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-y-0 w-1/3 -skew-x-24 bg-gradient-to-r from-transparent via-[#fff8cc]/75 to-transparent"
                        />
                      )}

                      {/* Crisp 4-Point Golden Star & Dust Burst */}
                      <div className="absolute top-1/2 left-1/2">
                        {(isGrandLegend
                          ? LEGEND_SPARKLES
                          : NORMAL_SPARKLES
                        ).map((p) => (
                          <motion.div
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
                              scale: [0, 1.15, 0.25],
                              opacity: [1, 1, 0],
                              rotate: p.rotate,
                            }}
                            transition={{
                              duration: isGrandLegend ? 1.45 : 1.05,
                              delay: p.delay,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{
                              width: p.size,
                              height: p.size,
                              marginLeft: -p.size / 2,
                              marginTop: -p.size / 2,
                            }}
                            className="absolute"
                          >
                            {p.isStar ? (
                              <FourPointStar
                                className="h-full w-full drop-shadow-[0_0_6px_rgba(255,244,180,0.95)]"
                                fill={
                                  "isRuby" in p && p.isRuby
                                    ? "#9E1924"
                                    : "#FFF9DC"
                                }
                              />
                            ) : (
                              <span className="block h-full w-full rounded-full bg-[#fff8d6] shadow-[0_0_8px_rgba(255,244,180,0.9)]" />
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* GACHA CHARGING OVERLAY: Refined Renaissance Astrolabe + Soft Tapered Rays + Circular Charge Gauge */}
                <AnimatePresence>
                  {isCharging && (
                    <motion.div
                      key="gacha-charge"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.26 }}
                      className={`absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden rounded-[26px] px-6 text-center sm:rounded-[30px] ${
                        isPendingLegend
                          ? "bg-[radial-gradient(circle_at_center,#4f0f17_0%,#1c0806_62%,#0c0302_100%)] text-[#fae39c]"
                          : "bg-[radial-gradient(circle_at_center,#3c240a_0%,#1a0e05_64%,#0e0702_100%)] text-[#fae39c]"
                      }`}
                    >
                      {/* Center Medallion + Perfectly Concentric Sunburst Rays, Halo & Circular Charge Ring */}
                      <div className="relative z-10 flex h-32 w-32 items-center justify-center">
                        {/* Clean Soft Tapered Renaissance Sunburst SVG anchored to exact medallion center */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: isPendingLegend ? 9 : 12,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2"
                        >
                          <RenaissanceSunburstSvg isLegend={isPendingLegend} />
                        </motion.div>

                        {/* Counter-rotating Delicate Outer Ring for Soeka Legend */}
                        {isPendingLegend && (
                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{
                              duration: 16,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#fff3ba]/40"
                          />
                        )}

                        {/* Soft Radial Core Glow directly behind the medallion */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${
                            isPendingLegend
                              ? "bg-[#ffe999]/35"
                              : "bg-[#f3c353]/30"
                          }`}
                        />

                        <svg
                          viewBox="0 0 120 120"
                          className="relative z-10 h-full w-full -rotate-90"
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke="rgba(250,227,156,0.22)"
                            strokeWidth="2.5"
                          />
                          <motion.circle
                            key={`ring-${pendingIndex}-${chargeDurationMs}`}
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke={isPendingLegend ? "#FFF7D1" : "#F3C353"}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeDasharray={339.29}
                            initial={{ strokeDashoffset: 339.29 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{
                              duration: chargeDurationMs / 1000,
                              ease: [0.4, 0, 0.2, 1],
                            }}
                          />
                        </svg>

                        <motion.div
                          initial={{ scale: 0.82 }}
                          animate={{
                            scale: isPendingLegend
                              ? [0.94, 1.06, 0.96, 1.09]
                              : [0.95, 1.04, 0.97],
                          }}
                          transition={{
                            duration: isPendingLegend ? 0.75 : 0.65,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute z-20 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#fff3ba] bg-gradient-to-br from-[#fff2b8] via-[#dfa93b] to-[#8f560b] shadow-[0_0_40px_rgba(250,227,156,0.65)]"
                        >
                          {isPendingLegend ? (
                            <RoyalCrownOrnament className="w-15 drop-shadow-sm" />
                          ) : isPendingFinale ? (
                            <Crown className="h-10 w-10 text-[#241005]" />
                          ) : (
                            <Sparkles className="h-9 w-9 text-[#241005]" />
                          )}
                        </motion.div>
                      </div>

                      <p className="font-secondary relative z-10 mt-7 text-xs tracking-[0.22em] text-[#fae39c]/90 uppercase drop-shadow-xs sm:text-sm">
                        {isPendingLegend
                          ? "Grand Finale · Mahkota Tertinggi"
                          : isPendingFinale
                            ? "3 Besar Puncak Apresiasi"
                            : "Membuka Segel Award Emas"}
                      </p>
                      <p className="font-primary relative z-10 mt-1.5 text-2xl text-white drop-shadow-xs sm:text-3xl">
                        Award {ROMAN[pendingIndex ?? 0] ?? (pendingIndex ?? 0) + 1} / IX
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* INITIAL SEALED STATE (Before Award I is opened) OR REVEALED GOLD PLATE CONTENT */}
                <AnimatePresence mode="wait">
                  {!currentAward ? (
                    <motion.div
                      key="sealed-vault"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center text-center"
                    >
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#6b3f07]/40 bg-gradient-to-br from-[#2c1507] via-[#1c0c04] to-[#120702] shadow-[0_14px_34px_-10px_rgba(44,21,7,0.65)] sm:h-32 sm:w-32">
                        <div className="pointer-events-none absolute inset-1.5 rounded-full border border-[#fae39c]/45" />
                        <Award className="h-12 w-12 text-[#fae39c] sm:h-14 sm:w-14" />
                      </div>

                      <span className="font-secondary mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#5e3807]/30 bg-[#2b1407]/10 px-3.5 py-0.5 text-xs font-bold italic text-[#3d1b06] sm:text-sm">
                        <Sparkles className="h-3.5 w-3.5 text-[#5a2b04]" />
                        <span>Hall of Fame · 9 Kategori</span>
                      </span>

                      <h3 className="font-primary mt-3 text-3xl leading-[1.02] text-[#1e0b03] sm:text-4xl">
                        Awarding 2026
                      </h3>
                      <p className="mt-2 max-w-md text-xs leading-relaxed text-[#3a1a07]/85 sm:text-sm">
                        Sembilan plakat emas apresiasi siap disingkap satu per
                        satu, dari kategori pertama hingga mahkota puncak{" "}
                        <strong className="font-primary text-[#1e0b03]">
                          Soeka Legend
                        </strong>
                        .
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentAward.id}
                      initial={{
                        opacity: 0,
                        scale: isGrandLegend ? 0.9 : 0.95,
                        y: isGrandLegend ? 14 : 8,
                      }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        scale: 0.97,
                        y: -6,
                        transition: { duration: 0.18 },
                      }}
                      transition={{
                        duration: isGrandLegend ? 0.55 : 0.4,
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
                              Award {ROMAN[activeIndex] ?? activeIndex + 1} / IX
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
                              initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
                              animate={{ scale: 1, rotate: 0, opacity: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 220,
                                damping: 16,
                                delay: 0.12,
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
                              stiffness: 260,
                              damping: 22,
                              delay: 0.12 + wIdx * 0.09,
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
                  )}
                </AnimatePresence>

                {/* Bottom Stage Controls inside the Fixed-Height Gold Plate */}
                <div className="relative z-10 mt-3 flex items-center justify-between gap-2 border-t border-[#5e3807]/25 pt-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeIndex <= 0 || isCharging}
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
                          ? "Buka Award · Soeka Legend"
                          : `Buka Award ${ROMAN[revealedCount] ?? revealedCount + 1}`}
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

          {/* RIGHT / TRAY: Fixed 9-Award Index (All 9 slots always present, constant height) */}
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
                              ? "Buka Award"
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

"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import HeroParallax from "./HeroParallax";
import ChapterNav, { STAGES } from "./ChapterNav";
import StatsBento from "./StatsBento";
import MomentsGallery from "./MomentsGallery";
import AwardsGrid from "./AwardsGrid";
import PersonalWrap from "./PersonalWrap";
import Footer2027 from "./Footer2027";
import type { Participant, SummaryData } from "@/types/wrap";

const NEXT_STAGE_LABELS: Record<number, string> = {
  1: "Lanjut ke Chapter II: The Polyglot Renaissance",
  2: "Lanjut ke Chapter III: Lebih dari Sekadar Meja",
  3: "Lanjut ke Chapter IV: Hall of Fame '26",
  4: "Lanjut ke Chapter V: Cek #SBWrap2026 Kamu",
  5: "Lanjut ke Chapter VI: Menuju 2027",
};

const DARK_STAGES = new Set([0, 2, 4, 6]);

export default function WrapExperience({
  summary,
  participants,
}: {
  summary: SummaryData;
  participants: Participant[];
}) {
  const [viewMode, setViewMode] = useState<"staged" | "all">("staged");
  const [stage, setStage] = useState<number>(0);

  const goToStage = useCallback(
    (nextStage: number) => {
      const clamped = Math.max(0, Math.min(STAGES.length - 1, nextStage));
      if (viewMode === "all") {
        const target = STAGES[clamped];
        if (clamped === 0) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document
            .getElementById(target.id)
            ?.scrollIntoView({ behavior: "smooth" });
        }
        setStage(clamped);
        return;
      }
      setStage(clamped);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [viewMode]
  );

  const unlockAllChapters = useCallback(() => {
    setViewMode("all");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      const next = prev === "staged" ? "all" : "staged";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return next;
    });
  }, []);

  // Optional keyboard navigation in staged mode when not typing in input
  useEffect(() => {
    if (viewMode !== "staged") return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" && stage < STAGES.length - 1) {
        goToStage(stage + 1);
      } else if (e.key === "ArrowLeft" && stage > 0) {
        goToStage(stage - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewMode, stage, goToStage]);

  const isDarkStage = DARK_STAGES.has(stage);

  if (viewMode === "all") {
    return (
      <main className="min-h-screen bg-[#F9F7F2] text-[#0F172A]">
        <HeroParallax
          isStaged={false}
          onJumpToWrap={() => goToStage(5)}
        />
        <div className="relative bg-[#F9F7F2] pt-3">
          <ChapterNav
            viewMode="all"
            activeStage={stage}
            onSelectStage={goToStage}
            onToggleMode={toggleViewMode}
          />
          <StatsBento data={summary} mode="both" />
          <MomentsGallery data={summary} />
          <AwardsGrid awards={summary.awards2026} />
          <PersonalWrap participants={participants} />
          <Footer2027
            isStaged={false}
            onBackTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        isDarkStage ? "bg-[#08111D] text-white" : "bg-[#F9F7F2] text-[#0F172A]"
      }`}
    >
      {/* Persistent Sticky Stage Dock on Chapters I - VI */}
      {stage > 0 && (
        <div className="pt-3">
          <ChapterNav
            viewMode="staged"
            activeStage={stage}
            onSelectStage={goToStage}
            onToggleMode={toggleViewMode}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={`stage-${stage}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {stage === 0 && (
            <HeroParallax
              isStaged={true}
              onStartJourney={() => goToStage(1)}
              onJumpToWrap={() => goToStage(5)}
              onShowAll={unlockAllChapters}
            />
          )}
          {stage === 1 && <StatsBento data={summary} mode="chapter1" />}
          {stage === 2 && <StatsBento data={summary} mode="chapter2" />}
          {stage === 3 && <MomentsGallery data={summary} />}
          {stage === 4 && <AwardsGrid awards={summary.awards2026} />}
          {stage === 5 && <PersonalWrap participants={participants} />}
          {stage === 6 && (
            <Footer2027
              isStaged={true}
              onUnlockAll={unlockAllChapters}
              onBackTop={() => goToStage(0)}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Seamless Editorial Chapter Transition Bar (Chapters I - V) */}
      {stage >= 1 && stage <= 5 && (
        <div
          className={`border-t py-8 sm:py-10 ${
            isDarkStage
              ? "border-white/10 bg-[#08111D] text-white"
              : "border-stone-300/70 bg-[#F9F7F2] text-slate-900"
          }`}
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-8">
            <button
              type="button"
              onClick={() => goToStage(stage - 1)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                isDarkStage
                  ? "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  : "border-stone-300 bg-white text-slate-700 hover:bg-stone-100"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>
                {stage === 1
                  ? "Kembali ke Prolog"
                  : `Chapter ${STAGES[stage - 1].roman}`}
              </span>
            </button>

            <span
              className={`font-serif italic text-base ${
                isDarkStage ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Bab {STAGES[stage].roman} dari VI
            </span>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={unlockAllChapters}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-medium transition ${
                  isDarkStage
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Lihat Semua</span>
              </button>

              <button
                type="button"
                onClick={() => goToStage(stage + 1)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold shadow-md transition hover:scale-[1.01] sm:text-sm ${
                  isDarkStage
                    ? "bg-amber-300 text-slate-950 hover:bg-amber-200"
                    : "bg-[#08111D] text-amber-300 hover:bg-slate-900"
                }`}
              >
                <span>{NEXT_STAGE_LABELS[stage]}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

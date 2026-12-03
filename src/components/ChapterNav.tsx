"use client";

import { useEffect, useRef } from "react";
import { Layers, Sparkles } from "lucide-react";

export const STAGES = [
  { index: 0, id: "prolog", roman: "0", label: "Prolog" },
  { index: 1, id: "kilas-balik", roman: "I", label: "Kilas Balik" },
  { index: 2, id: "bahasa", roman: "II", label: "Polyglot" },
  { index: 3, id: "momen", roman: "III", label: "Momen" },
  { index: 4, id: "awarding", roman: "IV", label: "Awarding" },
  { index: 5, id: "cek-wrap", roman: "V", label: "Cek Wrap" },
  { index: 6, id: "menuju-2027", roman: "VI", label: "2027" },
] as const;

export default function ChapterNav({
  viewMode,
  activeStage,
  onSelectStage,
  onToggleMode,
}: {
  viewMode: "staged" | "all";
  activeStage: number;
  onSelectStage: (stageIndex: number) => void;
  onToggleMode: () => void;
}) {
  const pillRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeBtn = pillRefs.current[activeStage];
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeStage, viewMode]);

  const progressPct =
    viewMode === "all"
      ? 100
      : Math.round((activeStage / (STAGES.length - 1)) * 100);

  return (
    <nav
      aria-label="Navigasi Bab #SBWrap2026"
      className="sticky top-2.5 z-40 mx-auto flex max-w-6xl flex-col items-center gap-1.5 px-3 sm:top-3 sm:px-6"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-stone-300/70 bg-[#08111D]/92 p-1 text-white shadow-[0_14px_40px_-10px_rgba(8,17,29,0.55)] backdrop-blur-xl sm:p-1.5 no-scrollbar">
        {STAGES.map((stage) => {
          const isActive =
            viewMode === "staged" && activeStage === stage.index;
          return (
            <button
              key={stage.id}
              ref={(el) => {
                pillRefs.current[stage.index] = el;
              }}
              type="button"
              onClick={() => onSelectStage(stage.index)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:px-3.5 ${
                isActive
                  ? "bg-amber-300 text-slate-950 shadow-xs"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {stage.index > 0 && (
                <span
                  className={`mr-1 font-serif italic text-sm ${
                    isActive ? "text-slate-900" : "text-amber-300/90"
                  }`}
                >
                  {stage.roman}.
                </span>
              )}
              {stage.label}
            </button>
          );
        })}

        <span className="mx-1 h-4 w-px shrink-0 bg-white/15" />

        <button
          type="button"
          onClick={onToggleMode}
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            viewMode === "all"
              ? "border-amber-300/50 bg-amber-300/20 text-amber-200"
              : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
          }`}
        >
          {viewMode === "all" ? (
            <>
              <Sparkles className="h-3 w-3 text-amber-300" />
              <span>Per Bab</span>
            </>
          ) : (
            <>
              <Layers className="h-3 w-3 text-amber-300" />
              <span>Semua</span>
            </>
          )}
        </button>
      </div>

      {viewMode === "staged" && (
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-stone-400/30 sm:w-64">
          <div
            style={{ width: `${Math.max(progressPct, 12)}%` }}
            className="h-full rounded-full bg-amber-400 transition-all duration-500 ease-out"
          />
        </div>
      )}
    </nav>
  );
}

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
      aria-label="Navigasi Chapter #SBWrap2026"
      className="sticky top-2.5 z-40 mx-auto flex max-w-6xl flex-col items-center gap-1.5 px-3 sm:top-3 sm:px-6"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/25 bg-[#000000]/92 p-1 text-white shadow-[0_14px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-1.5 no-scrollbar">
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
              className={`font-primary shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition-all duration-200 sm:px-3.5 ${
                isActive
                  ? "bg-[#f6f2e9] text-[#3d0c0f] shadow-xs"
                  : "text-white/80 hover:bg-white/15 hover:text-white"
              }`}
            >
              {stage.index > 0 && (
                <span
                  className={`font-secondary mr-1 italic text-sm font-normal tracking-normal ${
                    isActive ? "text-[#3d0c0f]" : "text-[#f6f2e9]"
                  }`}
                >
                  {stage.roman}.
                </span>
              )}
              {stage.label}
            </button>
          );
        })}

        <span className="mx-1 h-4 w-px shrink-0 bg-white/20" />

        <button
          type="button"
          onClick={onToggleMode}
          className={`font-primary inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition ${
            viewMode === "all"
              ? "border-[#f6f2e9] bg-[#f6f2e9] text-[#3d0c0f]"
              : "border-white/25 bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          {viewMode === "all" ? (
            <>
              <Sparkles className="h-3 w-3" />
              <span>Per Chapter</span>
            </>
          ) : (
            <>
              <Layers className="h-3 w-3" />
              <span>Semua</span>
            </>
          )}
        </button>
      </div>

      {viewMode === "staged" && (
        <div className="h-1 w-40 overflow-hidden rounded-full bg-[#3d0c0f]/15 sm:w-64">
          <div
            style={{ width: `${Math.max(progressPct, 12)}%` }}
            className="h-full rounded-full bg-[#3d0c0f] transition-all duration-500 ease-out"
          />
        </div>
      )}
    </nav>
  );
}

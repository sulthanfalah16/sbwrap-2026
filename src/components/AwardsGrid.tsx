"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { AwardCategory } from "@/types/wrap";

const AWARD_META: Record<
  string,
  { badge: string; group: "consistency" | "exploration"; accent: string }
> = {
  "soeka-legend": {
    badge: "01 · Legend",
    group: "consistency",
    accent: "text-[#F59E0B]",
  },
  "mvp-2026": {
    badge: "02 · MVP",
    group: "consistency",
    accent: "text-[#0284C7]",
  },
  "unstoppable-streak": {
    badge: "03 · Streak",
    group: "consistency",
    accent: "text-[#EC4899]",
  },
  "rookie-of-the-year": {
    badge: "04 · Rookie",
    group: "exploration",
    accent: "text-[#10B981]",
  },
  "polyglot-explorer": {
    badge: "05 · Polyglot",
    group: "exploration",
    accent: "text-[#0284C7]",
  },
  "level-up": {
    badge: "06 · Growth",
    group: "exploration",
    accent: "text-[#10B981]",
  },
  "the-comeback": {
    badge: "07 · Comeback",
    group: "exploration",
    accent: "text-[#EC4899]",
  },
  "early-bird": {
    badge: "08 · Speed",
    group: "consistency",
    accent: "text-[#F59E0B]",
  },
  "soeka-socialite": {
    badge: "09 · Socialite",
    group: "consistency",
    accent: "text-[#0284C7]",
  },
};

export default function AwardsGrid({ awards }: { awards: AwardCategory[] }) {
  const [filter, setFilter] = useState<"all" | "consistency" | "exploration">(
    "all"
  );
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleAwards = awards.filter((award) => {
    if (filter === "all") return true;
    return AWARD_META[award.id]?.group === filter;
  });

  const toggleShortlist = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="awarding"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
            Bab 04 · Hall of Fame · Awarding 2026
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-slate-900 sm:text-6xl">
            9 Kategori Apresiasi Komunitas.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Penghargaan resmi berdasarkan data bersih{" "}
            <span className="font-semibold text-slate-900">
              Database Soekabahasa
            </span>{" "}
            (2023–2026) pasca-deduplikasi identitas.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5 self-start rounded-full border border-slate-200 bg-white p-1">
          {[
            { id: "all", label: "Semua (9)" },
            { id: "consistency", label: "Konsistensi" },
            { id: "exploration", label: "Eksplorasi & Growth" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setFilter(tab.id as "all" | "consistency" | "exploration")
              }
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === tab.id
                  ? "bg-[#0B1622] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleAwards.map((award) => {
          const meta = AWARD_META[award.id] ?? {
            badge: "Award",
            group: "consistency",
            accent: "text-slate-700",
          };
          const isExpanded = !!expandedIds[award.id];

          return (
            <article
              key={award.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${meta.accent}`}
                  >
                    {meta.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-3xl text-slate-950">
                  {award.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {award.criteria}
                </p>

                <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {award.winners.map((winner) => (
                    <div
                      key={`${award.id}-${winner.name}`}
                      className="rounded-xl bg-[#F3F5F8] px-3.5 py-2.5"
                    >
                      <p className="text-sm font-bold text-slate-950">
                        {winner.name}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#0284C7]">
                        {winner.metric}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {award.shortlist.length > 0 && (
                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(award.id)}
                    className="flex w-full items-center justify-between text-xs font-semibold text-slate-600 hover:text-slate-950"
                  >
                    <span>
                      {isExpanded ? "Sembunyikan kandidat" : "Lihat kandidat teratas"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <ul className="mt-2.5 space-y-1 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                      {award.shortlist.map((item) => (
                        <li key={item} className="leading-relaxed">
                          · {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

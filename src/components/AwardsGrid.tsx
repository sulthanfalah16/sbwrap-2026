"use client";

import { useState } from "react";
import { ChevronDown, Crown, Flame, Sparkles, Compass, TrendingUp, RotateCcw, Zap, Users } from "lucide-react";
import type { AwardCategory } from "@/types/wrap";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

function AwardEmblem({ id }: { id: string }) {
  const cls = "h-5 w-5 text-amber-300";
  switch (id) {
    case "soeka-legend":
      return <Crown className={cls} />;
    case "mvp-2026":
      return <Sparkles className={cls} />;
    case "unstoppable-streak":
      return <Flame className={cls} />;
    case "rookie-of-the-year":
      return <Sparkles className="h-5 w-5 text-emerald-300" />;
    case "polyglot-explorer":
      return <Compass className="h-5 w-5 text-sky-300" />;
    case "level-up":
      return <TrendingUp className="h-5 w-5 text-emerald-300" />;
    case "the-comeback":
      return <RotateCcw className="h-5 w-5 text-pink-300" />;
    case "early-bird":
      return <Zap className={cls} />;
    default:
      return <Users className="h-5 w-5 text-sky-300" />;
  }
}

export default function AwardsGrid({ awards }: { awards: AwardCategory[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const crownAwards = awards.slice(0, 3);
  const deckAwards = awards.slice(3);

  return (
    <section
      id="awarding"
      className="scroll-mt-16 bg-[#08111D] py-16 text-[#F8FAFC] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-300">
              Chapter IV · Hall of Fame &apos;26
            </p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[1.02] tracking-tight text-white sm:text-6xl">
              9 Kategori Apresiasi.
            </h2>
          </div>
          <p className="font-serif italic text-lg text-amber-200/80 sm:text-xl">
            Data bersih 2023–2026 pasca-deduplikasi.
          </p>
        </div>

        {/* Grand Pedestal Showcase: Oil Painting + 3 Crown Jewels */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-amber-300/25 bg-[#0D192B] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Painting Column */}
            <div className="relative min-h-[250px] sm:min-h-[320px] lg:col-span-5">
              <img
                src="/art/hall-of-fame.jpg"
                alt="Lukisan chiaroscuro mahkota daun salam emas, jam pasir, dan kompas di atas pilar marmer"
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D192B] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0D192B]" />
              <span className="absolute top-4 left-4 rounded-full border border-amber-300/35 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md">
                Crown Jewels · I—III
              </span>
            </div>

            {/* Top 3 Crown Jewel Awards */}
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-6 lg:col-span-7">
              {crownAwards.map((award, idx) => (
                <div
                  key={award.id}
                  className="flex flex-col justify-between rounded-2xl border border-amber-300/20 bg-gradient-to-b from-amber-300/[0.08] to-[#08111D]/90 p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif italic text-lg text-amber-300">
                        {ROMAN[idx]}.
                      </span>
                      <AwardEmblem id={award.id} />
                    </div>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-white sm:text-3xl">
                      {award.title}
                    </h3>

                    <div className="mt-4 space-y-2">
                      {award.winners.map((w) => (
                        <div
                          key={`${award.id}-${w.name}`}
                          className="rounded-xl border border-white/10 bg-black/35 px-3 py-2"
                        >
                          <p className="text-xs font-bold text-white sm:text-sm">
                            {w.name}
                          </p>
                          <p className="font-mono text-[11px] font-semibold text-amber-300">
                            {w.metric}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {award.shortlist.length > 0 && (
                    <p className="mt-3 border-t border-white/10 pt-2.5 text-[11px] leading-snug text-slate-400">
                      {award.shortlist.slice(0, 2).join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Remaining 6 Collector Cards (Compact, Visual, Tap-to-Expand Runner-ups) */}
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {deckAwards.map((award, i) => {
            const roman = ROMAN[i + 3];
            const isOpen = openId === award.id;
            return (
              <article
                key={award.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101E30] p-5 transition hover:border-amber-300/35"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Trofi {roman}
                    </span>
                    <AwardEmblem id={award.id} />
                  </div>

                  <h3 className="mt-1.5 font-serif text-3xl text-white">
                    {award.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {award.criteria}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {award.winners.map((w) => (
                      <div
                        key={`${award.id}-${w.name}`}
                        className="flex-1 basis-[140px] rounded-xl border border-white/10 bg-[#08111D]/80 px-3 py-2.5"
                      >
                        <p className="text-xs font-bold text-white sm:text-sm">
                          {w.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-sky-300">
                          {w.metric}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {award.shortlist.length > 0 && (
                  <div className="mt-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : award.id)}
                      className="flex w-full items-center justify-between font-mono text-[11px] text-slate-400 hover:text-amber-200"
                    >
                      <span>{isOpen ? "Tutup kandidat" : "Kandidat lain"}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 border-t border-white/10 pt-2 text-xs text-slate-300">
                        {award.shortlist.join(" · ")}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

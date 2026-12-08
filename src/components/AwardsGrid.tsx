"use client";

import type { AwardCategory } from "@/types/wrap";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

function cleanText(text: string): string {
  return text.replace(/[–—]/g, "-").replace(/→/g, "ke");
}

export default function AwardsGrid({ awards }: { awards: AwardCategory[] }) {
  const topThreeAwards = awards.slice(0, 3);
  const sixGridAwards = awards.slice(3, 9);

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

          {/* Top-Left Chapter Badge (Renumbered cleanly to CHAPTER III) */}
          <div className="relative z-20 mx-auto max-w-7xl px-5 pt-5 sm:px-10 sm:pt-9">
            <p className="font-secondary text-xl font-bold tracking-tight text-[#3d0c0f] sm:text-3xl md:text-[34px]">
              CHAPTER III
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
      </div>

      {/* Cards Container: 3 Tall Portrait Black Cards + 6 Medium Black Cards */}
      <div className="relative z-30 mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
        {/* Top Row: 3 Tall Portrait Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 sm:gap-7">
          {topThreeAwards.map((award, idx) => (
            <article
              key={award.id}
              className="flex min-h-[340px] flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.38)] sm:p-8 md:min-h-[450px]"
            >
              <div>
                <p className="font-secondary text-sm italic text-white/70">
                  Kategori {ROMAN[idx]}
                </p>
                <h3 className="font-primary mt-1 text-2xl leading-tight text-white sm:text-[26px]">
                  {award.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {cleanText(award.criteria)}
                </p>

                <div className="mt-5 space-y-2.5">
                  {award.winners.map((winner) => (
                    <div
                      key={`${award.id}-${winner.name}`}
                      className="rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3"
                    >
                      <p className="font-primary text-base text-white">
                        {winner.name}
                      </p>
                      <p className="font-secondary mt-0.5 text-sm italic text-white/85">
                        {cleanText(winner.metric)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {award.shortlist.length > 0 && (
                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="font-primary text-[11px] uppercase tracking-normal text-white/60">
                    Nominasi Teratas
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    {award.shortlist.map(cleanText).join(" · ")}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom 3x2 Grid: 6 Medium Black Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {sixGridAwards.map((award, idx) => (
            <article
              key={award.id}
              className="flex flex-col justify-between rounded-[36px] border-[2.5px] border-white bg-[#000000] p-7 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.36)] sm:p-8"
            >
              <div>
                <p className="font-secondary text-sm italic text-white/70">
                  Kategori {ROMAN[idx + 3]}
                </p>
                <h3 className="font-primary mt-1 text-xl leading-tight text-white sm:text-2xl">
                  {award.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {cleanText(award.criteria)}
                </p>

                <div className="mt-4 space-y-2">
                  {award.winners.map((winner) => (
                    <div
                      key={`${award.id}-${winner.name}`}
                      className="rounded-2xl border border-white/18 bg-white/[0.07] px-3.5 py-2.5"
                    >
                      <p className="font-primary text-sm text-white sm:text-base">
                        {winner.name}
                      </p>
                      <p className="font-secondary text-xs italic text-white/80 sm:text-sm">
                        {cleanText(winner.metric)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {award.shortlist.length > 0 && (
                <p className="mt-4 border-t border-white/15 pt-3 text-xs leading-relaxed text-white/70">
                  {award.shortlist.map(cleanText).join(" · ")}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

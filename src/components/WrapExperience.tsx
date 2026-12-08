"use client";

import { useCallback } from "react";
import HeroParallax from "./HeroParallax";
import StatsBento from "./StatsBento";
import AwardsGrid from "./AwardsGrid";
import PersonalWrap from "./PersonalWrap";
import Footer2027 from "./Footer2027";
import type { Participant, SummaryData } from "@/types/wrap";

export default function WrapExperience({
  summary,
  participants,
}: {
  summary: SummaryData;
  participants: Participant[];
}) {
  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="min-h-dvh bg-[#f6f2e9] text-[#3d0c0f]">
      <HeroParallax
        onStartJourney={() => scrollToSection("kilas-balik")}
        onJumpToWrap={() => scrollToSection("cek-wrap")}
      />
      <StatsBento data={summary} />
      <AwardsGrid awards={summary.awards2026} />
      <PersonalWrap participants={participants} />
      <Footer2027
        onBackTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />
    </main>
  );
}

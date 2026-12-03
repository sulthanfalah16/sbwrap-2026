import HeroParallax from "@/components/HeroParallax";
import ChapterNav from "@/components/ChapterNav";
import StatsBento from "@/components/StatsBento";
import MomentsGallery from "@/components/MomentsGallery";
import AwardsGrid from "@/components/AwardsGrid";
import PersonalWrap from "@/components/PersonalWrap";
import Footer2027 from "@/components/Footer2027";
import summaryJson from "@/data/summary.json";
import participantsJson from "@/data/participants.json";
import type { Participant, SummaryData } from "@/types/wrap";

const summaryData = summaryJson as SummaryData;
const participantsData = participantsJson as Participant[];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F9F7F2] text-[#0F172A]">
      <HeroParallax />
      <div className="relative bg-[#F9F7F2] pt-3">
        <ChapterNav />
        <StatsBento data={summaryData} />
        <MomentsGallery data={summaryData} />
        <AwardsGrid awards={summaryData.awards2026} />
        <PersonalWrap participants={participantsData} />
        <Footer2027 />
      </div>
    </main>
  );
}

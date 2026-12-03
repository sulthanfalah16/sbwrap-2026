import WrapExperience from "@/components/WrapExperience";
import summaryJson from "@/data/summary.json";
import participantsJson from "@/data/participants.json";
import type { Participant, SummaryData } from "@/types/wrap";

const summaryData = summaryJson as SummaryData;
const participantsData = participantsJson as Participant[];

export default function HomePage() {
  return (
    <WrapExperience summary={summaryData} participants={participantsData} />
  );
}

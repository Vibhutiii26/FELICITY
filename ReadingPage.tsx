import { CardSelection } from "@/components/reading/CardSelection";
import { ReadingResults } from "@/components/reading/ReadingResults";
import { useSeo } from "@/lib/seo";
import { useReading } from "@/state/reading";

export default function ReadingPage() {
  const { state } = useReading();
  useSeo(
    "Free Six-Card Tarot Reading Online | FELICITY",
    "Choose six cards from the full 78-card tarot deck and explore a reflective reading for love, career, self-discovery, life guidance, spiritual growth or friendships.",
    "reading",
  );
  return <div className="page-bg pb-10">{state.stage === "results" && state.draws.length === 6 ? <ReadingResults /> : <CardSelection />}</div>;
}

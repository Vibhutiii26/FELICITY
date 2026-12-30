import { Link } from "react-router-dom";
import { DailyCardPanel } from "@/components/DailyCard";
import { FloatingStars } from "@/components/ui/Decor";
import { useSeo } from "@/lib/seo";

export default function DailyPage() {
  useSeo(
    "Daily Tarot Card | Your Card of the Day | FELICITY",
    "Reveal your daily tarot card, with keywords, an interpretation and a reflection question. Your card stays the same all day and changes tomorrow.",
    "daily",
  );
  return (
    <div className="page-bg relative overflow-hidden pb-10">
      <FloatingStars density={8} />
      <div className="relative mx-auto max-w-5xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">Daily card</p>
          <h1 className="text-[2.4rem] sm:text-6xl">A little message for today.</h1>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Take a moment to discover a card and reflect on the theme it brings into your day.
          </p>
        </div>
        <div className="card-surface mt-10 p-6 sm:p-10">
          <DailyCardPanel showReflect />
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Want to go deeper? <Link className="font-medium text-lav-500 underline underline-offset-4" to="/reading">Draw a six-card reading</Link>.
        </p>
      </div>
    </div>
  );
}

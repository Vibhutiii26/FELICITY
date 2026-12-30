import { HeroSection } from "@/components/home/HeroSection";
import {
  DailySection, ExploreReadings, HowItWorks, IntroSection, JournalSection, LearnSection, LibraryPreview,
  NewsletterSection, PremiumPreview, SixCardSection,
} from "@/components/home/HomeSections";
import { useSeo } from "@/lib/seo";

export default function HomePage() {
  useSeo(
    "Felicity | Online Tarot Readings, Card Meanings & Daily Tarot",
    "Explore tarot with FELICITY. Discover online tarot readings, all 78 tarot card meanings, daily cards, and beginner-friendly resources for reflection and self-discovery.",
  );
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ExploreReadings />
      <SixCardSection />
      <DailySection />
      <HowItWorks />
      <LibraryPreview />
      <LearnSection />
      <PremiumPreview />
      <JournalSection />
      <NewsletterSection />
    </>
  );
}

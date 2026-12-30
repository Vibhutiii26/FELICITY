import { Link } from "react-router-dom";
import { BookOpen, Compass, Heart } from "lucide-react";
import { CardFace } from "@/components/art/CardArt";
import { FloatingStars, Reveal, Sparkle } from "@/components/ui/Decor";
import { CARD_BY_ID } from "@/data/deck";
import { useSeo } from "@/lib/seo";

export default function AboutPage() {
  useSeo(
    "About FELICITY | A Welcoming Space for Tarot & Reflection",
    "FELICITY is a welcoming digital space to explore tarot, learn about the cards, and use symbolic interpretations as a tool for reflection and self-discovery.",
    "about",
  );
  const values = [
    { icon: Heart, title: "Warm, never fearful", text: "Every card, including the difficult ones, is framed with care. You'll never be told something frightening about your future." },
    { icon: BookOpen, title: "Beginner-friendly, depth for everyone", text: "Clear language and gentle guidance for newcomers, with symbolism and detail for experienced readers." },
    { icon: Compass, title: "You hold the compass", text: "Tarot is a mirror, not a map. FELICITY encourages reflection and personal choice rather than predictions." },
  ];
  return (
    <div className="page-bg relative overflow-hidden pb-10">
      <FloatingStars density={7} />
      <div className="relative mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-3">About FELICITY</p>
            <h1 className="text-[2.4rem] sm:text-6xl">A little clarity, a little curiosity, and a little magic.</h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
              FELICITY is a welcoming digital space where people can explore tarot, learn about the cards, and use symbolic interpretations as a tool for reflection and self-discovery.
            </p>
          </div>
          <div className="mx-auto flex gap-3" aria-hidden="true">
            {["the-moon", "the-star"].map((id, i) => (
              <div key={id} className={`w-[110px] overflow-hidden shadow-[0_18px_30px_-14px_rgba(110,90,140,0.6)] sm:w-[130px] ${i ? "translate-y-6 rotate-3" : "-rotate-3"}`} style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%" }}>
                <CardFace card={CARD_BY_ID[id]} />
              </div>
            ))}
          </div>
        </div>

        <Reveal className="card-surface mt-14 p-7 sm:p-12">
          <h2 className="text-3xl sm:text-4xl">Why we made it</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
            <p>
              Tarot can feel mysterious, and sometimes a little intimidating. We wanted a place that felt more like a quiet, softly lit room than a crystal-ball tent: somewhere you can pause, draw a few cards and think about your life from a new angle.
            </p>
            <p>
              FELICITY is designed for beginners who are curious about where to start, and for experienced tarot enthusiasts who enjoy having a beautiful, thoughtful space for daily practice. You'll find a complete 78-card library, a signature six-card reading, a daily card, and lessons that explain everything in plain language.
            </p>
            <p>
              Our interpretations are written for reflection. They focus on communication, boundaries, choices and growth rather than on certainties about the future or other people's private thoughts. Tarot readings are intended for entertainment and personal reflection, and your choices and actions shape your journey.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="h-full rounded-[1.5rem] bg-gradient-to-br from-white to-lav-100/70 p-6 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-lav-500 shadow-sm"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-4 text-2xl">{title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Sparkle size={22} className="mx-auto mb-3" />
          <p className="font-display text-3xl sm:text-4xl">Take a moment for yourself.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/reading" className="btn btn-primary">Start Your Reading</Link>
            <Link to="/learn" className="btn btn-ghost">Learn Tarot</Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, BookHeart, BookOpen, Check, ChevronLeft, ChevronRight, Crown, Eye, Heart, Layers, Library, NotebookPen,
  Palette, PenLine, Route, Sparkles, Star, Layers3, History, Sprout, SunMoon, ListChecks, GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";
import { CardFace } from "@/components/art/CardArt";
import { CategoryCard } from "@/components/CategoryCard";
import { DailyCardPanel } from "@/components/DailyCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { FloatingStars, Reveal, SectionHeading, Sparkle } from "@/components/ui/Decor";
import { CARD_BY_ID, CATEGORIES, POSITIONS } from "@/data/deck";
import { useApp } from "@/state/app";

/* 2. Introduction */
export function IntroSection() {
  const items = [
    { icon: Eye, title: "Find Clarity", text: "Explore different perspectives on the questions that matter to you." },
    { icon: Heart, title: "Discover Yourself", text: "Use tarot as a tool for self-reflection." },
    { icon: Route, title: "Follow Your Journey", text: "Build a regular practice of reflection and personal growth." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="intro-heading">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <Sparkle size={22} className="mx-auto mb-4" />
          <h2 id="intro-heading" className="text-[2.2rem] sm:text-5xl">A little space for reflection.</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
            Sometimes, all we need is a moment to pause and look at things from a different perspective. FELICITY brings tarot,
            reflection, and self-discovery together in one peaceful space.
          </p>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="h-full rounded-[1.5rem] bg-gradient-to-br from-white to-lav-100/70 p-6 text-center shadow-soft sm:p-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-lav-500 shadow-sm">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-ink-soft">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* 3. Explore readings */
export function ExploreReadings() {
  return (
    <section className="bg-gradient-to-b from-transparent via-lav-100/50 to-transparent py-20 sm:py-24" aria-labelledby="explore-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Choose a focus" title={<span id="explore-heading">What would you like guidance on?</span>}>
            Every reading begins with a theme. Choose the area of life you'd like to reflect on.
          </SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.08}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. Signature six-card reading */
const SIX = ["the-star", "the-lovers", "strength", "the-moon", "the-sun", "the-world"];

export function SixCardSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#6E5A85] via-[#7C6893] to-[#8D7A9E] py-20 text-white sm:py-28" aria-labelledby="six-heading">
      <FloatingStars density={8} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3 !text-[#F6EDD2]">Our signature reading</p>
            <h2 id="six-heading" className="!text-white text-[2.2rem] sm:text-6xl">Six cards. One moment of clarity.</h2>
            <p className="mt-4 text-base text-white/90 sm:text-lg">
              Choose six cards and explore the different perspectives they bring to your question.
            </p>
          </div>
        </Reveal>

        <ol className="mx-auto mt-14 grid max-w-4xl grid-cols-3 gap-x-3 gap-y-9 sm:gap-x-7 lg:grid-cols-6 lg:gap-x-5" aria-label="The six positions of the reading">
          {SIX.map((id, i) => (
            <Reveal as="li" key={id} delay={i * 0.08} className="text-center lg:[&:nth-child(2)]:translate-y-5 lg:[&:nth-child(3)]:translate-y-9 lg:[&:nth-child(4)]:translate-y-9 lg:[&:nth-child(5)]:translate-y-5">
              <div>
                <div
                  className="mx-auto w-full max-w-[150px] overflow-hidden shadow-[0_18px_30px_-14px_rgba(30,20,50,0.6)] ring-2 ring-gold/70 transition duration-300 hover:-translate-y-2"
                  style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%", rotate: `${(i - 2.5) * 1.6}deg` }}
                >
                  <CardFace card={CARD_BY_ID[id]} />
                </div>
                <p className="mt-3 text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.12em] text-[#F6EDD2] sm:text-xs">
                  {i + 1}. {POSITIONS[i].title}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-20 text-center">
          <Link to="/reading" className="btn btn-gold !px-8 !py-4 text-base">
            <Sparkles size={18} /> Begin Your Six-Card Reading
          </Link>
          <p className="mt-4 text-sm text-white/80">Free. No account needed. About five minutes.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* 5. Daily card */
export function DailySection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="daily-heading">
      <Reveal>
        <SectionHeading eyebrow="Daily card" title={<span id="daily-heading">A little message for today.</span>}>
          Take a moment to discover a card and reflect on the theme it brings into your day.
        </SectionHeading>
      </Reveal>
      <Reveal className="card-surface mt-12 p-6 sm:p-10" delay={0.1}>
        <DailyCardPanel />
        <div className="mt-6 text-center md:text-left">
          <Link to="/daily" className="inline-flex items-center gap-1.5 text-sm font-medium text-lav-500 underline underline-offset-4 hover:text-ink">
            Open the full Daily Card page <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* 6. How it works */
export function HowItWorks() {
  const steps = [
    { icon: PenLine, title: "Set Your Intention", text: "Think about the area of life you want to reflect on." },
    { icon: Layers, title: "Choose Your Cards", text: "Select six cards from the deck." },
    { icon: BookOpen, title: "Discover Their Meaning", text: "Explore the individual messages and the overall reading." },
  ];
  return (
    <section className="bg-gradient-to-b from-lav-100/60 to-transparent py-20 sm:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="How it works" title={<span id="how-heading">Your reading, in three little steps.</span>} />
        </Reveal>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-lav-300 md:block" aria-hidden="true" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.12} className="relative text-center">
              <div>
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-lav-500 shadow-soft ring-4 ring-bg">
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-display text-base font-bold text-ink">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 7. Library preview */
const PREVIEW = ["the-fool", "the-magician", "the-high-priestess", "the-empress", "the-lovers", "the-star", "the-moon", "the-sun", "ace-of-cups", "queen-of-wands", "three-of-swords", "ten-of-pentacles"];

export function LibraryPreview() {
  const { openCard } = useApp();
  const scroller = useRef<HTMLDivElement>(null);
  const by = (dir: number) => scroller.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  return (
    <section className="py-20 sm:py-24" aria-labelledby="library-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Tarot library" title={<span id="library-heading">Get to know your cards.</span>}>
            Discover the meanings, symbols, and stories behind the tarot deck.
          </SectionHeading>
        </Reveal>
        <div className="relative mt-12">
          <div ref={scroller} className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 sm:-mx-6 sm:px-6" tabIndex={0} role="region" aria-label="Selected tarot cards, scroll horizontally">
            {PREVIEW.map((id) => {
              const c = CARD_BY_ID[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openCard(id)}
                  className="group w-[170px] shrink-0 snap-start text-left sm:w-[200px]"
                  aria-label={`${c.name}. View meaning`}
                >
                  <div className="overflow-hidden shadow-[0_14px_26px_-14px_rgba(110,90,140,0.65)] transition duration-300 group-hover:-translate-y-2" style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%" }}>
                    <CardFace card={c} />
                  </div>
                  <p className="mt-3 font-display text-xl font-semibold leading-tight">{c.name}</p>
                  <p className="text-sm text-ink-soft">{c.keywords.slice(0, 2).join(" · ")}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-center gap-3">
            <button type="button" className="btn btn-ghost !min-h-11 !w-11 !p-0" onClick={() => by(-1)} aria-label="Scroll cards left"><ChevronLeft size={20} /></button>
            <button type="button" className="btn btn-ghost !min-h-11 !w-11 !p-0" onClick={() => by(1)} aria-label="Scroll cards right"><ChevronRight size={20} /></button>
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link to="/library" className="btn btn-primary">
            <Library size={18} /> Explore All 78 Cards
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 8. Learn tarot */
export const LEARN_TOPICS = [
  { id: "beginners", icon: Sprout, title: "Tarot for Beginners", text: "What tarot is, and what it isn't." },
  { id: "major-arcana", icon: Star, title: "Understanding the Major Arcana", text: "The 22 cards of life's big themes." },
  { id: "minor-arcana", icon: Layers3, title: "Understanding the Minor Arcana", text: "56 cards for everyday moments." },
  { id: "suits", icon: SunMoon, title: "The Four Suits", text: "Wands, Cups, Swords and Pentacles." },
  { id: "reversed", icon: History, title: "Upright and Reversed Meanings", text: "Two ways a card can speak." },
  { id: "spreads", icon: ListChecks, title: "How to Interpret a Spread", text: "Turn six cards into one story." },
];

export function LearnSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="learn-heading">
      <Reveal>
        <SectionHeading eyebrow="Learn tarot" title={<span id="learn-heading">New to tarot? You're in the right place.</span>}>
          Tarot doesn't have to feel complicated. Start with the basics and discover the meaning behind each card at your own pace.
        </SectionHeading>
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LEARN_TOPICS.map(({ id, icon: Icon, title, text }, i) => (
          <Reveal as="li" key={id} delay={(i % 3) * 0.08} className="h-full">
            <div className="h-full">
              <Link to={`/learn?topic=${id}`} className="card-surface group flex h-full items-start gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-18px_rgba(141,122,158,0.6)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lav-100 text-lav-500">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[1.35rem] font-semibold leading-tight">{title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{text}</span>
                </span>
                <ArrowRight size={18} className="ml-auto mt-1 shrink-0 text-lav-300 transition group-hover:translate-x-1 group-hover:text-lav-500" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link to="/learn" className="btn btn-primary"><GraduationCap size={18} /> Start Learning</Link>
      </div>
    </section>
  );
}

/* 9. Premium preview */
export const PREMIUM_FEATURES = [
  { icon: Layers, label: "More reading layouts" },
  { icon: History, label: "Saved reading history" },
  { icon: NotebookPen, label: "Personal tarot journal" },
  { icon: BookOpen, label: "Detailed card interpretations" },
  { icon: PenLine, label: "Additional reflection prompts" },
  { icon: Palette, label: "Custom reading themes" },
];

export function PremiumPreview() {
  return (
    <section className="px-4 py-12 sm:px-6" aria-labelledby="premium-heading">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-white via-lav-100 to-lav-200 p-8 shadow-soft sm:p-14">
        <FloatingStars density={5} />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-3 inline-flex items-center gap-2"><Crown size={14} /> FELICITY Premium · Preview</p>
            <h2 id="premium-heading" className="text-[2.2rem] sm:text-5xl">Make your tarot journey a little more personal.</h2>
            <p className="mt-4 text-ink-soft">
              Premium is still being prepared. Here's a first look at what's planned. Nothing can be purchased yet.
            </p>
            <Link to="/premium" className="btn btn-primary mt-7">Explore Premium <ArrowRight size={17} /></Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {PREMIUM_FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lav-100 text-lav-500"><Icon size={19} aria-hidden="true" /></span>
                <span className="text-[0.95rem] font-medium leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 10. Free journal */
export function JournalSection() {
  const { openModal } = useApp();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="journal-heading">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="relative mx-auto w-[15rem] sm:w-[17rem]">
            <motion.div whileHover={{ rotate: -2, y: -6 }} className="relative aspect-[3/4] rounded-r-3xl rounded-l-lg bg-gradient-to-br from-lav-200 to-lav-300 p-3 shadow-[0_30px_50px_-24px_rgba(80,60,110,0.7)]">
              <div className="absolute inset-y-0 left-0 w-4 rounded-l-lg bg-lav-500/60" aria-hidden="true" />
              <div className="ml-4 flex h-full flex-col items-center justify-center rounded-2xl border border-gold/80 bg-bg/90 p-4 text-center">
                <Sparkle size={26} />
                <p className="mt-3 font-display text-[1.7rem] font-semibold leading-none">The Little</p>
                <p className="font-display text-[1.7rem] font-semibold leading-tight">Tarot Journal</p>
                <p className="mt-3 text-[0.6rem] uppercase tracking-[0.28em] text-gold-deep">Felicity</p>
              </div>
            </motion.div>
            <Sparkle size={20} className="absolute -right-4 top-6 animate-twinkle" />
            <Sparkle size={14} className="absolute -left-4 bottom-10 animate-twinkle" color="#B9A5D0" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-3">Free download</p>
          <h2 id="journal-heading" className="text-[2.2rem] sm:text-5xl">A little something for your journey.</h2>
          <p className="mt-4 text-ink-soft sm:text-lg">
            Download The Little Tarot Journal, a collection of pages designed to help you reflect, learn, and record your tarot journey.
          </p>
          <ul className="mt-5 grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
            {["Daily card tracker", "Reflection pages", "Major Arcana cheat sheet", "Four-suit reference", "Six-card templates", "Intention-setting pages"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check size={15} className="text-lav-500" aria-hidden="true" /> {t}</li>
            ))}
          </ul>
          <button type="button" onClick={() => openModal("journal")} className="btn btn-gold mt-7">
            <BookHeart size={18} /> Get Your Free Journal
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* 11. Newsletter */
export function NewsletterSection() {
  return (
    <section className="px-4 pb-6 pt-8 sm:px-6" aria-labelledby="news-heading">
      <Reveal>
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-lav-100 to-lav-200 p-8 text-center shadow-soft sm:p-12">
          <FloatingStars density={4} />
          <div className="relative">
            <h2 id="news-heading" className="text-[2.1rem] sm:text-5xl">A little magic in your inbox.</h2>
            <p className="mx-auto mt-3 max-w-lg text-ink-soft">
              Receive tarot tips, reflection prompts, and little reminders to slow down and reconnect with yourself.
            </p>
            <div className="mx-auto mt-6 max-w-md"><NewsletterForm idPrefix="nl-home" /></div>
            <p className="mt-3 text-xs text-ink-soft">Preview: the newsletter service isn't connected yet.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

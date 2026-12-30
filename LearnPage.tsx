import { useEffect, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, HeartHandshake, Hourglass, MessageCircleQuestion, NotebookPen, Sparkles, X } from "lucide-react";
import { CardFace } from "@/components/art/CardArt";
import { SuitSymbol } from "@/components/art/Emblems";
import { FloatingStars, Reveal, Sparkle } from "@/components/ui/Decor";
import { CARD_BY_ID, POSITIONS, SUITS, SUIT_INFO } from "@/data/deck";
import type { Suit } from "@/data/types";
import { useSeo } from "@/lib/seo";

const NAV = [
  ["beginners", "What is Tarot?"],
  ["deck", "The 78-card deck"],
  ["major-arcana", "Major Arcana"],
  ["minor-arcana", "Minor Arcana"],
  ["suits", "The four suits"],
  ["courts", "Court cards"],
  ["reversed", "Upright & reversed"],
  ["questions", "Asking a question"],
  ["spreads", "Reading a spread"],
  ["tips", "Beginner tips"],
] as const;

function Mini({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={`overflow-hidden shadow-[0_12px_22px_-12px_rgba(110,90,140,0.6)] ${className}`} style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%" }}>
      <CardFace card={CARD_BY_ID[id]} />
    </div>
  );
}

function Topic({ id, n, title, intro, children }: { id: string; n: number; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28" aria-labelledby={`${id}-h`}>
      <Reveal>
        <div className="card-surface p-6 sm:p-10">
          <p className="eyebrow">Lesson {n}</p>
          <h2 id={`${id}-h`} className="mt-1 text-3xl sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>
          <div className="mt-8">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

const SuitIcon = ({ suit }: { suit: Suit }) => (
  <svg viewBox="-26 -36 52 72" width="44" height="60" aria-hidden="true"><SuitSymbol suit={suit} /></svg>
);

export default function LearnPage() {
  useSeo(
    "Learn Tarot for Beginners | Card Meanings, Suits & Spreads | FELICITY",
    "New to tarot? Learn the 78-card deck, the Major and Minor Arcana, the four suits, court cards, reversed cards and how to read a spread, in clear, friendly steps.",
    "learn",
  );
  const [params] = useSearchParams();
  const topic = params.get("topic");

  useEffect(() => {
    if (!topic) return;
    const t = window.setTimeout(() => document.getElementById(topic)?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    return () => window.clearTimeout(t);
  }, [topic]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="page-bg relative pb-10">
      <FloatingStars density={6} />
      <div className="relative mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">Learn tarot</p>
          <h1 className="text-[2.4rem] sm:text-6xl">New to tarot? You're in the right place.</h1>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Tarot doesn't have to feel complicated. Start with the basics and discover the meaning behind each card at your own pace.
          </p>
        </div>

        <nav aria-label="Lessons" className="mt-8 flex flex-wrap justify-center gap-2">
          {NAV.map(([id, label]) => (
            <button key={id} type="button" onClick={() => go(id)} className="rounded-full border border-lav-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-ink-soft transition hover:bg-white hover:text-ink">
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-12 space-y-8">
          <Topic id="beginners" n={1} title="What is Tarot?" intro="Tarot is a deck of 78 illustrated cards. People use it as a mirror for reflection: each card offers an image and a theme, and you decide what it means for your own life. It isn't about fixed predictions. It's about asking better questions.">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <ul className="space-y-3">
                {[
                  ["A tool for reflection", "Cards give you symbols to think with, like a prompt for journalling."],
                  ["A conversation with yourself", "Your reactions to a card often reveal as much as its traditional meaning."],
                  ["Not a promise about the future", "Your choices and actions shape your path. Tarot simply helps you see them more clearly."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <Sparkle size={16} className="mt-1.5 shrink-0" />
                    <span><strong className="font-semibold">{t}.</strong> <span className="text-ink-soft">{d}</span></span>
                  </li>
                ))}
              </ul>
              <div className="mx-auto flex gap-3">
                {["the-fool", "the-magician", "the-star"].map((id, i) => (
                  <Mini key={id} id={id} className={`w-[84px] sm:w-[104px] ${i === 1 ? "-translate-y-3" : ""}`} />
                ))}
              </div>
            </div>
          </Topic>

          <Topic id="deck" n={2} title="Understanding the 78-card deck" intro="Every tarot deck follows the same structure: 22 Major Arcana cards for life's big themes, and 56 Minor Arcana cards for everyday experiences, split into four suits of 14.">
            <div role="img" aria-label="The deck: 22 Major Arcana, and four suits of 14 cards each, makes 78 cards" className="flex flex-col gap-3">
              <div className="flex h-16 overflow-hidden rounded-2xl text-center text-sm font-semibold sm:h-20">
                <div className="flex items-center justify-center bg-lav-500 px-2 text-white" style={{ flex: 22 }}>Major · 22</div>
                {SUITS.map((s, i) => (
                  <div key={s} className={`flex items-center justify-center px-1 ${["bg-gold", "bg-lav-300 text-ink", "bg-lav-200", "bg-[#E6D9B8]"][i]} text-ink`} style={{ flex: 14 }}>
                    <span className="hidden sm:inline">{s} · 14</span><span className="sm:hidden">14</span>
                  </div>
                ))}
              </div>
              <p className="text-center font-display text-2xl text-ink">22 + (4 × 14) = <strong>78</strong></p>
            </div>
            <p className="mt-3 text-center text-sm text-ink-soft">On mobile the labels shorten: purple is Major Arcana, followed by Wands, Cups, Swords and Pentacles.</p>
          </Topic>

          <Topic id="major-arcana" n={3} title="Major Arcana explained" intro="The Major Arcana tells a story, often called the Fool's Journey. It begins with The Fool stepping into the unknown and ends with The World, a cycle completed. When these cards appear, they often point to bigger themes and turning points.">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Cards 0–VII", "Beginnings and foundations", "Learning who you are and how the world works.", ["the-fool", "the-magician", "the-chariot"]],
                ["Cards VIII–XIV", "Inner work and change", "Facing challenges, finding balance and meaning.", ["strength", "the-hermit", "temperance"]],
                ["Cards XV–XXI", "Awakening and fulfilment", "Releasing what binds you, then arriving at wholeness.", ["the-tower", "the-star", "the-world"]],
              ].map(([range, title, text, ids]) => (
                <div key={range as string} className="rounded-2xl bg-lav-100/60 p-5">
                  <p className="eyebrow">{range as string}</p>
                  <h3 className="mt-1 text-2xl">{title as string}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{text as string}</p>
                  <div className="mt-4 flex gap-2">
                    {(ids as string[]).map((id) => <Mini key={id} id={id} className="w-1/3" />)}
                  </div>
                </div>
              ))}
            </div>
          </Topic>

          <Topic id="minor-arcana" n={4} title="Minor Arcana explained" intro="The 56 Minor Arcana cards describe the everyday: conversations, work, feelings, decisions. Each suit runs from Ace (a beginning) to Ten (a completion), followed by four court cards. Follow the numbers and you follow a small story in each suit.">
            <ol className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((n, i) => (
                <li key={n} className="rounded-xl bg-lav-100/70 p-2 text-center">
                  <span className="block font-display text-xl font-semibold">{n}</span>
                  <span className="block text-[0.65rem] leading-tight text-ink-soft">
                    {["start", "choice", "growth", "pause", "challenge", "harmony", "review", "action", "nearly", "complete"][i]}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-start gap-2 rounded-2xl bg-white/70 p-4 text-sm text-ink-soft">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-gold-deep" />
              Example: the Ace of Cups is a new emotional beginning; the Five of Cups, a moment of disappointment; the Ten of Cups, emotional fulfilment.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              {["ace-of-cups", "five-of-cups", "ten-of-cups"].map((id) => <Mini key={id} id={id} className="w-[90px] sm:w-[110px]" />)}
            </div>
          </Topic>

          <Topic id="suits" n={5} title="Understanding the four suits" intro="Each suit belongs to an element and speaks about a different area of life. When you see several cards from one suit in a reading, that area is probably in focus.">
            <div className="grid gap-4 sm:grid-cols-2">
              {SUITS.map((s) => (
                <div key={s} className="flex gap-4 rounded-2xl bg-lav-100/60 p-5">
                  <SuitIcon suit={s} />
                  <div>
                    <h3 className="text-2xl">{s} <span className="text-base font-normal text-gold-deep">· {SUIT_INFO[s].element}</span></h3>
                    <p className="mt-1 text-sm text-ink-soft">{SUIT_INFO[s].domain.replace(/^./, (c) => c.toUpperCase())}.</p>
                    <p className="mt-1 text-sm italic text-ink-soft">{SUIT_INFO[s].emblem}</p>
                  </div>
                </div>
              ))}
            </div>
          </Topic>

          <Topic id="courts" n={6} title="Understanding court cards" intro="Each suit has four court cards: Page, Knight, Queen and King. They can describe people in your life, but also parts of you, or the way you're approaching a situation.">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["page-of-cups", "Page", "The curious student. New messages and fresh interest."],
                ["knight-of-cups", "Knight", "The seeker in motion. Pursuit, energy, adventure."],
                ["queen-of-cups", "Queen", "Inward mastery. Nurturing and embodying the suit."],
                ["king-of-cups", "King", "Outward mastery. Leadership and responsibility."],
              ].map(([id, t, d]) => (
                <div key={id} className="text-center">
                  <Mini id={id} className="mx-auto w-full max-w-[130px]" />
                  <h3 className="mt-3 text-2xl">{t}</h3>
                  <p className="text-sm text-ink-soft">{d}</p>
                </div>
              ))}
            </div>
          </Topic>

          <Topic id="reversed" n={7} title="Upright and reversed cards" intro="A card can land the right way up (upright) or upside down (reversed). Upright cards express their theme directly. Reversed cards suggest the energy is blocked, delayed, turned inward, or asking for a softer approach. A reversed card is never simply 'bad'.">
            <div className="grid items-center gap-6 sm:grid-cols-2">
              <div className="flex items-center gap-5 rounded-2xl bg-lav-100/60 p-5">
                <Mini id="the-sun" className="w-[96px] shrink-0" />
                <div>
                  <h3 className="text-2xl">The Sun, upright</h3>
                  <p className="text-sm text-ink-soft">Joy, clarity and confidence flow freely. Enjoy what's going well.</p>
                </div>
              </div>
              <div className="flex items-center gap-5 rounded-2xl bg-lav-100/60 p-5">
                <div className="w-[96px] shrink-0 rotate-180"><Mini id="the-sun" /></div>
                <div>
                  <h3 className="text-2xl">The Sun, reversed</h3>
                  <p className="text-sm text-ink-soft">The warmth is still there, but dimmed. Look for small sources of light.</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-ink-soft">New to tarot? Start with upright cards only. In FELICITY's reading, reversed cards are optional.</p>
          </Topic>

          <Topic id="questions" n={8} title="How to ask a tarot question" intro="Good questions are open, personal and focused on what you can influence. They invite reflection rather than a yes-or-no answer.">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white/80 p-5">
                <p className="flex items-center gap-2 font-semibold text-ink"><Check size={18} className="text-lav-500" /> Try asking</p>
                <ul className="mt-3 space-y-2 text-ink-soft">
                  <li>“What might help me feel more confident in my studies?”</li>
                  <li>“What should I keep in mind as I approach this conversation?”</li>
                  <li>“What am I not seeing about this decision?”</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white/80 p-5">
                <p className="flex items-center gap-2 font-semibold text-ink"><X size={18} className="text-[#9b3d62]" /> Try to avoid</p>
                <ul className="mt-3 space-y-2 text-ink-soft">
                  <li>“Will they text me back?” (it hands your power to someone else)</li>
                  <li>“Will I definitely get the job?” (tarot can't guarantee outcomes)</li>
                  <li>“What does my friend really think of me?” (we can't read minds)</li>
                </ul>
              </div>
            </div>
          </Topic>

          <Topic id="spreads" n={9} title="How to interpret a tarot spread" intro="A spread is a layout where each position has its own question. FELICITY's six-card spread gives you six angles on one situation. Read the cards one at a time, then step back for the bigger picture.">
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {POSITIONS.map((p) => (
                <li key={p.id} className="flex gap-3 rounded-2xl bg-lav-100/60 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg font-bold">{p.id}</span>
                  <span>
                    <span className="block font-display text-xl font-semibold leading-tight">{p.title}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">{p.question}</span>
                  </span>
                </li>
              ))}
            </ol>
            <h3 className="mt-8 text-2xl">A simple way to read it</h3>
            <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-ink-soft marker:font-semibold marker:text-gold-deep">
              <li>Look at all six cards together first. What is the overall mood?</li>
              <li>Notice patterns: many Major Arcana cards, a repeated suit, or repeated numbers.</li>
              <li>Read each card in its position, and say what you notice before reading the meaning.</li>
              <li>Look for connections: which cards echo, support or contrast with each other?</li>
              <li>Finish with one reflection or small action that feels doable.</li>
            </ol>
            <Link to="/reading" className="btn btn-primary mt-6">Try a six-card reading <ArrowRight size={16} /></Link>
          </Topic>

          <Topic id="tips" n={10} title="Tips for beginners" intro="There's no single right way to read tarot. These gentle habits will help you build confidence.">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { i: Hourglass, t: "Go slowly", d: "Pull one card a day and look at it before reading the meaning." },
                { i: NotebookPen, t: "Keep a journal", d: "Notes help you notice patterns, and they make the meanings your own." },
                { i: MessageCircleQuestion, t: "Trust your first impression", d: "What the picture makes you feel is a valid starting point." },
                { i: HeartHandshake, t: "Be kind to yourself", d: "A tough card is an invitation to care, not a verdict." },
                { i: Sparkles, t: "Use keywords, not scripts", d: "Learn a few keywords per card instead of memorising paragraphs." },
                { i: Check, t: "Remember you decide", d: "Tarot reflects possibilities. Your choices write the story." },
              ].map(({ i: Icon, t, d }) => (
                <li key={t} className="rounded-2xl bg-lav-100/60 p-5">
                  <Icon size={22} className="text-lav-500" aria-hidden="true" />
                  <h3 className="mt-2 text-2xl">{t}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{d}</p>
                </li>
              ))}
            </ul>
          </Topic>
        </div>

        <Reveal className="mt-14 text-center">
          <p className="font-display text-3xl">Ready to put it into practice?</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/reading" className="btn btn-primary">Start Your Reading</Link>
            <Link to="/library" className="btn btn-ghost">Browse the Card Library</Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

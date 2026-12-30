import { memo, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Check, RotateCcw, Shuffle, Sparkles, Trash2 } from "lucide-react";
import { CardBack } from "@/components/art/CardArt";
import { CATEGORY_ICONS } from "@/components/CategoryCard";
import { FloatingStars } from "@/components/ui/Decor";
import { CATEGORIES, CATEGORY_BY_ID, CARD_BY_ID } from "@/data/deck";
import type { CategoryId } from "@/data/types";
import { useReading } from "@/state/reading";
import { useApp } from "@/state/app";

const DeckCard = memo(function DeckCard({
  index,
  order,
  locked,
  onToggle,
}: {
  index: number;
  order: number;
  locked: boolean;
  onToggle: () => void;
}) {
  const selected = order > 0;
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        aria-label={
          selected
            ? `Card ${index + 1} of 78, chosen as card ${order}. Press to deselect`
            : `Choose card ${index + 1} of 78${locked ? " (six cards already chosen)" : ""}`
        }
        className={`deck-card relative block w-full rounded-[7%/4.1%] outline-offset-4 ${
          selected ? "-translate-y-2 shadow-glow" : "shadow-[0_8px_16px_-10px_rgba(110,90,140,0.6)]"
        } ${locked && !selected ? "opacity-50" : ""}`}
        style={{ aspectRatio: "200 / 340" }}
      >
        <CardBack />
        {selected && (
          <>
            <span className="pointer-events-none absolute inset-0 rounded-[7%/4.1%] bg-gold/25 ring-2 ring-inset ring-gold" aria-hidden="true" />
            <span
              className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white font-display text-xl font-bold text-ink shadow-lg"
              aria-hidden="true"
            >
              {order}
            </span>
          </>
        )}
      </button>
    </li>
  );
});

export function CardSelection() {
  const { state, setCategory, setQuestion, setIncludeReversed, toggleCard, resetSelection, shuffleDeck, reveal, saved, openSaved, deleteSaved } =
    useReading();
  const { toast } = useApp();
  const [params] = useSearchParams();
  const [barNote, setBarNote] = useState("");

  // Pre-select a category from ?category=
  useEffect(() => {
    const c = params.get("category") as CategoryId | null;
    if (c && CATEGORY_BY_ID[c]) setCategory(c);
  }, [params, setCategory]);

  const count = state.selected.length;
  const full = count === 6;

  const onToggle = (id: string) => {
    if (!state.selected.includes(id) && full) {
      setBarNote("You've chosen six cards. Deselect one to swap it for another.");
      toast("You've chosen six cards. Deselect one to swap it for another.");
      return;
    }
    setBarNote("");
    toggleCard(id);
  };

  const doReveal = () => {
    reveal();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {/* Introduction */}
      <section className="relative overflow-hidden">
        <FloatingStars density={6} />
        <div className="relative mx-auto max-w-4xl px-4 pb-8 pt-12 text-center sm:px-6 sm:pt-16">
          <p className="eyebrow mb-3">Six-card reading</p>
          <h1 className="text-[2.4rem] sm:text-6xl">Let's see what the cards have to say.</h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-soft sm:text-lg">
            Take a breath, settle into your question, and choose six cards from the deck.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6" aria-labelledby="setup-heading">
        <div className="card-surface p-5 sm:p-8">
          <h2 id="setup-heading" className="text-2xl sm:text-3xl">1. Choose your focus</h2>
          <div role="radiogroup" aria-label="Reading category" className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {CATEGORIES.map((c) => {
              const Icon = CATEGORY_ICONS[c.id];
              const active = state.category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setCategory(c.id)}
                  className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-[0.92rem] font-medium transition ${
                    active ? "border-lav-500 bg-lav-100 text-ink shadow-sm" : "border-lav-200 bg-white/70 text-ink-soft hover:bg-white"
                  }`}
                >
                  <Icon size={19} className={active ? "text-lav-500" : "text-lav-300"} aria-hidden="true" />
                  <span className="leading-tight">{c.name}</span>
                  {active && <Check size={16} className="ml-auto shrink-0 text-lav-500" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-ink-soft">{CATEGORY_BY_ID[state.category].blurb}</p>

          <div className="mt-6">
            <label htmlFor="question" className="mb-1.5 block text-base font-medium">
              What would you like to reflect on? <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <textarea
              id="question"
              rows={3}
              className="field resize-y"
              placeholder="Write your question here…"
              value={state.question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={280}
            />
            <p className="mt-1.5 text-xs text-ink-soft">
              Open questions work best, like "What might help me move forward?" You can leave this blank.
            </p>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 accent-[#8D7A9E]"
              checked={state.includeReversed}
              onChange={(e) => setIncludeReversed(e.target.checked)}
            />
            <span>
              <span className="font-medium text-ink">Include reversed cards.</span> Some cards may appear upside down, offering a quieter
              or more inward reading. Leave unchecked if you're new to tarot.
            </span>
          </label>
        </div>

        {saved.length > 0 && (
          <details className="card-surface mt-4 p-5">
            <summary className="flex cursor-pointer items-center gap-2 font-medium text-ink">
              <BookOpen size={18} className="text-lav-500" /> Readings saved on this device ({saved.length})
            </summary>
            <ul className="mt-3 divide-y divide-lav-100">
              {saved.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <span>
                    <span className="font-medium">{CATEGORY_BY_ID[r.category].name}</span>
                    <span className="text-ink-soft"> · {new Date(r.createdAt).toLocaleDateString()} · {r.draws.map((d) => CARD_BY_ID[d.cardId].name).slice(0, 2).join(", ")}…</span>
                  </span>
                  <span className="flex gap-2">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => { openSaved(r.id); window.scrollTo({ top: 0 }); }}>Open</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteSaved(r.id)} aria-label={`Delete saved reading from ${new Date(r.createdAt).toLocaleDateString()}`}>
                      <Trash2 size={15} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      {/* Deck */}
      <section className="mx-auto mt-12 max-w-6xl px-3 sm:px-6" aria-labelledby="deck-heading">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="deck-heading" className="text-3xl sm:text-4xl">2. Choose six cards</h2>
          <p className="mt-2 text-ink-soft">
            Let your intuition lead. All 78 cards are face down. The order you choose them in becomes their position in your reading:
            your first card is Card 1.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-4 sm:gap-x-4 sm:gap-y-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-9" aria-label="The tarot deck, 78 cards face down">
          {state.deckOrder.map((id, i) => (
            <DeckCard key={id} index={i} order={state.selected.indexOf(id) + 1} locked={full} onToggle={() => onToggle(id)} />
          ))}
        </ul>

        {/* Sticky action bar */}
        <div className="sticky bottom-3 z-30 mt-8">
          <motion.div
            layout
            className="mx-auto max-w-3xl rounded-[1.5rem] border border-lav-200 bg-white/92 p-3 shadow-[0_18px_40px_-16px_rgba(110,90,140,0.55)] backdrop-blur-md sm:p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-2xl font-semibold leading-none text-ink" aria-live="polite" aria-atomic="true">
                  {count}/6 cards selected
                </p>
                <div className="mt-2 flex gap-1.5" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={`h-2 w-6 rounded-full transition-colors ${i < count ? "bg-gold" : "bg-lav-200"}`} />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-ghost btn-sm" onClick={shuffleDeck} aria-label="Shuffle the deck">
                  <Shuffle size={15} /> <span className="hidden sm:inline">Shuffle</span>
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { resetSelection(); setBarNote(""); }} disabled={count === 0}>
                  <RotateCcw size={15} /> Reset Selection
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={doReveal} disabled={!full}>
                  <Sparkles size={15} /> Reveal My Cards
                </button>
              </div>
            </div>
            {(barNote || !full) && (
              <p className="mt-2 text-xs text-ink-soft" role="note">
                {barNote || (count === 0 ? "Choose exactly six cards to continue." : `Choose ${6 - count} more ${6 - count === 1 ? "card" : "cards"} to continue.`)}
              </p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

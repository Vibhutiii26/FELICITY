import { memo, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CardFace } from "@/components/art/CardArt";
import { FloatingStars } from "@/components/ui/Decor";
import { DECK, SUIT_INFO } from "@/data/deck";
import type { TarotCardData } from "@/data/types";
import { useSeo } from "@/lib/seo";
import { useApp } from "@/state/app";

const FILTERS = ["All Cards", "Major Arcana", "Minor Arcana", "Wands", "Cups", "Swords", "Pentacles"] as const;
type Filter = (typeof FILTERS)[number];

const matches = (c: TarotCardData, f: Filter) => {
  switch (f) {
    case "All Cards": return true;
    case "Major Arcana": return c.arcana === "Major";
    case "Minor Arcana": return c.arcana === "Minor";
    default: return c.suit === f;
  }
};

const LibraryCard = memo(function LibraryCard({ card, onOpen }: { card: TarotCardData; onOpen: (id: string) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(card.id)}
        className="card-surface group flex h-full w-full flex-col p-3 text-left transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_36px_-18px_rgba(141,122,158,0.6)] sm:p-4"
        aria-label={`${card.name}. View full meaning`}
      >
        <div className="mx-auto w-full max-w-[200px] overflow-hidden shadow-[0_10px_20px_-12px_rgba(110,90,140,0.6)]" style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%" }}>
          <CardFace card={card} />
        </div>
        <h3 className="mt-3 text-xl leading-tight sm:text-2xl">{card.name}</h3>
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
          {card.arcana === "Major" ? "Major Arcana" : `Minor · ${card.suit}`}
        </p>
        <p className="mt-2 line-clamp-3 text-sm text-ink-soft">{card.short}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {card.keywords.slice(0, 3).map((k) => (
            <span key={k} className="chip !text-[0.7rem]">{k}</span>
          ))}
        </div>
      </button>
    </li>
  );
});

export default function LibraryPage() {
  useSeo(
    "Tarot Card Library | All 78 Tarot Card Meanings | FELICITY",
    "Browse all 78 tarot cards: Major Arcana and the four suits of the Minor Arcana. Search by name and explore upright and reversed meanings, symbolism and reflection questions.",
    "library",
  );
  const { openCard } = useApp();
  const [filter, setFilter] = useState<Filter>("All Cards");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f, DECK.filter((c) => matches(c, f)).length])), []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DECK.filter((c) => matches(c, filter) && (!q || c.name.toLowerCase().includes(q)));
  }, [filter, query]);

  return (
    <div className="page-bg relative overflow-hidden pb-10">
      <FloatingStars density={6} />
      <div className="relative mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">The complete deck</p>
          <h1 className="text-[2.4rem] sm:text-6xl">Get to know your cards.</h1>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Discover the meanings, symbols, and stories behind all 78 cards of the tarot deck.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <label htmlFor="card-search" className="sr-only">Search tarot cards by name</label>
          <div className="relative">
            <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lav-300" aria-hidden="true" />
            <input
              id="card-search"
              type="search"
              className="field !rounded-full !pl-12 !pr-12 shadow-sm"
              placeholder="Search for a card, such as “Moon” or “Queen of Cups”"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft hover:bg-lav-100">
                <X size={17} />
              </button>
            )}
          </div>

          <div role="radiogroup" aria-label="Filter cards" className="mt-5 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === f ? "border-lav-500 bg-lav-500 text-white shadow-md" : "border-lav-200 bg-white/70 text-ink-soft hover:bg-white"
                }`}
              >
                {f} <span className={filter === f ? "opacity-80" : "opacity-60"}>({counts[f]})</span>
              </button>
            ))}
          </div>
          {filter !== "All Cards" && filter !== "Major Arcana" && filter !== "Minor Arcana" && (
            <p className="mt-4 text-center text-sm text-ink-soft">
              <strong className="font-semibold text-ink">{filter}</strong> belong to the element of {SUIT_INFO[filter].element}: {SUIT_INFO[filter].domain}.
            </p>
          )}
        </div>

        <p className="mt-8 text-center text-sm text-ink-soft" aria-live="polite">
          Showing {results.length} of 78 cards
        </p>

        {results.length === 0 ? (
          <div className="card-surface mx-auto mt-6 max-w-md p-8 text-center">
            <p className="font-display text-2xl">No cards found.</p>
            <p className="mt-1 text-ink-soft">Try a different spelling, or clear the search.</p>
            <button type="button" className="btn btn-primary btn-sm mt-4" onClick={() => { setQuery(""); setFilter("All Cards"); }}>
              Show all cards
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {results.map((c) => (
              <LibraryCard key={c.id} card={c} onOpen={(id) => openCard(id)} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DECK } from "@/data/deck";
import type { CategoryId, DrawnCard } from "@/data/types";
import { shuffled } from "@/lib/daily";
import { KEYS, load, save } from "@/lib/storage";

export interface ReadingState {
  category: CategoryId;
  question: string;
  includeReversed: boolean;
  deckOrder: string[];
  selected: string[];
  stage: "select" | "results";
  draws: DrawnCard[];
  createdAt?: string;
}

export interface SavedReading {
  id: string;
  createdAt: string;
  category: CategoryId;
  question: string;
  draws: DrawnCard[];
}

const freshDeck = () => shuffled(DECK.map((c) => c.id));

function initial(): ReadingState {
  const stored = load<ReadingState | null>(KEYS.reading, null);
  const valid =
    stored &&
    Array.isArray(stored.deckOrder) &&
    stored.deckOrder.length === 78 &&
    new Set(stored.deckOrder).size === 78 &&
    Array.isArray(stored.selected) &&
    stored.selected.length <= 6;
  if (valid && stored) {
    if (stored.stage === "results" && stored.draws?.length !== 6) return { ...stored, stage: "select" };
    return stored;
  }
  return {
    category: "life",
    question: "",
    includeReversed: false,
    deckOrder: freshDeck(),
    selected: [],
    stage: "select",
    draws: [],
  };
}

interface Ctx {
  state: ReadingState;
  setCategory: (c: CategoryId) => void;
  setQuestion: (q: string) => void;
  setIncludeReversed: (v: boolean) => void;
  toggleCard: (id: string) => boolean;
  resetSelection: () => void;
  shuffleDeck: () => void;
  reveal: () => void;
  newReading: () => void;
  saved: SavedReading[];
  saveCurrent: () => SavedReading | null;
  deleteSaved: (id: string) => void;
  openSaved: (id: string) => void;
}

const ReadingCtx = createContext<Ctx | null>(null);

export function ReadingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ReadingState>(initial);
  const [saved, setSaved] = useState<SavedReading[]>(() => load<SavedReading[]>(KEYS.saved, []));

  useEffect(() => save(KEYS.reading, state), [state]);
  useEffect(() => save(KEYS.saved, saved), [saved]);

  const setCategory = useCallback((category: CategoryId) => setState((s) => ({ ...s, category })), []);
  const setQuestion = useCallback((question: string) => setState((s) => ({ ...s, question: question.slice(0, 280) })), []);
  const setIncludeReversed = useCallback((includeReversed: boolean) => setState((s) => ({ ...s, includeReversed })), []);

  const toggleCard = useCallback(
    (id: string) => {
      let ok = true;
      setState((s) => {
        if (s.selected.includes(id)) return { ...s, selected: s.selected.filter((x) => x !== id) };
        if (s.selected.length >= 6) {
          ok = false;
          return s;
        }
        return { ...s, selected: [...s.selected, id] };
      });
      return ok;
    },
    [],
  );

  const resetSelection = useCallback(() => setState((s) => ({ ...s, selected: [] })), []);
  const shuffleDeck = useCallback(() => setState((s) => ({ ...s, deckOrder: freshDeck() })), []);

  const reveal = useCallback(() => {
    setState((s) => {
      if (s.selected.length !== 6) return s;
      const draws: DrawnCard[] = s.selected.map((cardId) => ({
        cardId,
        reversed: s.includeReversed ? Math.random() < 0.3 : false,
      }));
      return { ...s, draws, stage: "results", createdAt: new Date().toISOString() };
    });
  }, []);

  const newReading = useCallback(
    () =>
      setState((s) => ({
        ...s,
        selected: [],
        draws: [],
        stage: "select",
        deckOrder: freshDeck(),
        createdAt: undefined,
      })),
    [],
  );

  const saveCurrent = useCallback((): SavedReading | null => {
    if (state.stage !== "results" || state.draws.length !== 6) return null;
    const createdAt = state.createdAt ?? new Date().toISOString();
    const existing = saved.find((r) => r.createdAt === createdAt);
    if (existing) return existing;
    const entry: SavedReading = {
      id: `r-${Date.now()}`,
      createdAt,
      category: state.category,
      question: state.question,
      draws: state.draws,
    };
    setSaved((list) => [entry, ...list].slice(0, 30));
    return entry;
  }, [state, saved]);

  const deleteSaved = useCallback((id: string) => setSaved((list) => list.filter((r) => r.id !== id)), []);

  const openSaved = useCallback(
    (id: string) => {
      const r = saved.find((x) => x.id === id);
      if (!r) return;
      setState((s) => ({
        ...s,
        category: r.category,
        question: r.question,
        draws: r.draws,
        selected: r.draws.map((d) => d.cardId),
        stage: "results",
        createdAt: r.createdAt,
      }));
    },
    [saved],
  );

  const value = useMemo(
    () => ({
      state,
      setCategory,
      setQuestion,
      setIncludeReversed,
      toggleCard,
      resetSelection,
      shuffleDeck,
      reveal,
      newReading,
      saved,
      saveCurrent,
      deleteSaved,
      openSaved,
    }),
    [state, saved, setCategory, setQuestion, setIncludeReversed, toggleCard, resetSelection, shuffleDeck, reveal, newReading, saveCurrent, deleteSaved, openSaved],
  );

  return <ReadingCtx.Provider value={value}>{children}</ReadingCtx.Provider>;
}

export function useReading() {
  const v = useContext(ReadingCtx);
  if (!v) throw new Error("useReading must be used inside ReadingProvider");
  return v;
}

import { MAJORS } from "./majors";
import { MINOR_SOURCE } from "./minors";
import type { Category, Energy, Position, Suit, TarotCardData } from "./types";

export const SUITS: Suit[] = ["Wands", "Cups", "Swords", "Pentacles"];

const RANKS = [
  "Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Page", "Knight", "Queen", "King",
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const SUIT_INFO: Record<
  Suit,
  { element: string; domain: string; sentence: string; emblem: string; colour: string }
> = {
  Wands: {
    element: "Fire",
    domain: "energy, passion, ambition and creative drive",
    sentence:
      "As a card of Wands, it belongs to the element of Fire, so it speaks of energy, passion, ambition and creative drive.",
    emblem: "A living staff, still sprouting leaves, for growth and creative fire.",
    colour: "#C9A86A",
  },
  Cups: {
    element: "Water",
    domain: "emotions, relationships, intuition and imagination",
    sentence:
      "As a card of Cups, it belongs to the element of Water, so it speaks of emotions, relationships, intuition and imagination.",
    emblem: "A chalice that holds feeling, for emotional depth and connection.",
    colour: "#B9A5D0",
  },
  Swords: {
    element: "Air",
    domain: "thoughts, communication, truth and decisions",
    sentence:
      "As a card of Swords, it belongs to the element of Air, so it speaks of thoughts, communication, truth and decisions.",
    emblem: "A double-edged blade, for clear thought and honest words.",
    colour: "#8D7A9E",
  },
  Pentacles: {
    element: "Earth",
    domain: "work, resources, health, home and practical life",
    sentence:
      "As a card of Pentacles, it belongs to the element of Earth, so it speaks of work, resources, health, home and practical life.",
    emblem: "A coin marked with a five-pointed star, for tangible, grounded results.",
    colour: "#B89F66",
  },
};

const RANK_FRAME: Record<number, string> = {
  1: "As an Ace, it offers a seed of potential rather than a finished story: a doorway you are free to step through.",
  2: "As a Two, it concerns choices, partnership and balance between two forces.",
  3: "As a Three, it points to early growth, collaboration and the first results of a shared effort.",
  4: "As a Four, it speaks of foundations, pauses and the need to consolidate before moving on.",
  5: "As a Five, it brings challenge or change, which can be uncomfortable but is often a catalyst for growth.",
  6: "As a Six, it signals harmony, generosity and movement toward easier ground.",
  7: "As a Seven, it asks for reflection, assessment and perseverance.",
  8: "As an Eight, it speaks of movement, mastery and effort being put to work.",
  9: "As a Nine, it describes the final stretch, with its mixture of achievement and fatigue.",
  10: "As a Ten, it marks the completion of a cycle, for better or worse, and the lessons it leaves behind.",
  11: "As a Page, it brings the curious student energy of beginnings, messages and new interests.",
  12: "As a Knight, it brings energy of pursuit and movement, and asks how you carry it with awareness.",
  13: "As a Queen, it brings mature, inward-facing mastery: a way of embodying the suit with care.",
  14: "As a King, it brings outward-facing mastery: leadership, responsibility and steady authority.",
};

const ENERGY_BY_NUMBER: Record<number, Energy> = {
  1: "beginning", 2: "balance", 3: "growth", 4: "inner", 5: "upheaval", 6: "balance",
  7: "inner", 8: "growth", 9: "fulfilment", 10: "fulfilment",
  11: "beginning", 12: "growth", 13: "inner", 14: "growth",
};

const firstSentence = (text: string) => {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : text).trim();
};

const NUMERALS = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Page", "Knight", "Queen", "King"];

const majorCards: TarotCardData[] = MAJORS.map((m, i) => ({
  id: slug(m.name),
  name: m.name,
  arcana: "Major",
  number: i,
  numeral: m.numeral,
  keywords: m.kw,
  short: m.s,
  upright: m.u,
  reversed: m.r,
  detailed: m.d,
  reflection: m.q,
  symbolism: m.sy,
  action: m.a,
  energy: m.e,
}));

const minorCards: TarotCardData[] = SUITS.flatMap((suit) =>
  MINOR_SOURCE[suit].map((t, i): TarotCardData => {
    const number = i + 1;
    const name = `${RANKS[i]} of ${suit}`;
    const [kw, upright, reversed, action, reflection, symbol, energyOverride] = t;
    const info = SUIT_INFO[suit];
    const rankFrame = RANK_FRAME[number];
    return {
      id: slug(name),
      name,
      arcana: "Minor",
      suit,
      number,
      numeral: NUMERALS[i],
      keywords: kw.split(","),
      short: firstSentence(upright),
      upright,
      reversed,
      detailed: `${upright} ${rankFrame} ${info.sentence} Reflect on how you might ${action}.`,
      reflection,
      symbolism: `${symbol} In the suit of ${suit}, the recurring emblem is ${info.emblem.charAt(0).toLowerCase()}${info.emblem.slice(1)}`,
      action,
      energy: energyOverride ?? ENERGY_BY_NUMBER[number],
    };
  }),
);

/** The complete 78-card deck, in traditional order. */
export const DECK: TarotCardData[] = [...majorCards, ...minorCards];

export const CARD_BY_ID: Record<string, TarotCardData> = Object.fromEntries(DECK.map((c) => [c.id, c]));

export const getCard = (id: string): TarotCardData => CARD_BY_ID[id];

export const cardLabel = (c: TarotCardData) =>
  c.arcana === "Major" ? "Major Arcana" : `Minor Arcana · ${c.suit}`;

// ---- Sanity checks (fail loudly in development if the deck is ever edited incorrectly)
if (import.meta.env?.DEV) {
  const ids = new Set(DECK.map((c) => c.id));
  console.assert(DECK.length === 78 && ids.size === 78, "FELICITY: the deck must contain exactly 78 unique cards");
}

export const CATEGORIES: Category[] = [
  {
    id: "love",
    name: "Love & Relationships",
    blurb: "Reflect on connection, communication, boundaries and the patterns you bring to relationships.",
    focus: "communication, boundaries, connection, self-understanding and relationship patterns",
  },
  {
    id: "career",
    name: "Career & Education",
    blurb: "Explore your goals, learning, work and the decisions that shape your path.",
    focus: "learning, work, goals, skills and decisions",
  },
  {
    id: "self",
    name: "Self Discovery",
    blurb: "Meet your inner world: your values, habits, strengths and what you truly need.",
    focus: "your values, habits, strengths and inner needs",
  },
  {
    id: "life",
    name: "Life Guidance",
    blurb: "Find perspective on crossroads, big changes and everyday questions.",
    focus: "everyday choices, crossroads and the bigger direction of your life",
  },
  {
    id: "spiritual",
    name: "Spiritual Growth",
    blurb: "Deepen your sense of meaning, intuition and inner stillness.",
    focus: "meaning, intuition, inner stillness and personal practice",
  },
  {
    id: "friendships",
    name: "Friendships",
    blurb: "Reflect on community, loyalty, support and the people who help you feel like yourself.",
    focus: "community, loyalty, mutual support and how you show up for others",
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  Category["id"],
  Category
>;

export const POSITIONS: Position[] = [
  {
    id: 1,
    title: "Present Perspective",
    question: "What is happening in the situation, and what perspective might be useful to consider?",
  },
  {
    id: 2,
    title: "What You Desire",
    question: "What hopes, needs, or intentions may be important to you?",
  },
  {
    id: 3,
    title: "What You May Be Overlooking",
    question: "What other perspective, detail, or possibility could be worth considering?",
  },
  {
    id: 4,
    title: "Your Strengths",
    question: "What personal qualities, resources, or strengths can you draw upon?",
  },
  {
    id: 5,
    title: "What Needs Attention",
    question: "What area may benefit from patience, awareness, or a change in approach?",
  },
  {
    id: 6,
    title: "Guidance Moving Forward",
    question: "What thoughtful next step or reflection could help you move forward?",
  },
];

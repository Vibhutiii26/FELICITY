export type Suit = "Wands" | "Cups" | "Swords" | "Pentacles";
export type Arcana = "Major" | "Minor";
export type Energy = "beginning" | "inner" | "growth" | "balance" | "upheaval" | "fulfilment";

export interface TarotCardData {
  id: string;
  name: string;
  arcana: Arcana;
  suit?: Suit;
  /** 0-21 for Major Arcana, 1-14 for Minor Arcana (11-14 are court cards) */
  number: number;
  numeral: string;
  keywords: string[];
  short: string;
  upright: string;
  reversed: string;
  detailed: string;
  reflection: string;
  symbolism: string;
  /** Verb phrase used in sentences like "You might ..." */
  action: string;
  energy: Energy;
}

export type CategoryId =
  | "love"
  | "career"
  | "self"
  | "life"
  | "spiritual"
  | "friendships";

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  focus: string;
}

export interface Position {
  id: number;
  title: string;
  question: string;
}

export interface DrawnCard {
  cardId: string;
  reversed: boolean;
}

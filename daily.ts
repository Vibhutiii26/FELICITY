import { DECK } from "@/data/deck";
import type { TarotCardData } from "@/data/types";

/** Local calendar date as YYYY-MM-DD. */
export function todayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Small, stable string hash (cyrb53). */
function hash(str: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** The card of the day: deterministic for a given calendar date, so refreshing never changes it. */
export function getDailyCard(key = todayKey()): TarotCardData {
  return DECK[hash(`felicity-daily-${key}`) % DECK.length];
}

/** Seeded PRNG (mulberry32) for repeatable shuffles when we need them. */
export function shuffled<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const DAILY_PROMPTS = [
  "What is one small thing I can do today that reflects this card's message?",
  "Where might this theme already be showing up in my day?",
  "How would I like to feel by this evening, and what could help?",
];

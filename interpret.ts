import { CATEGORY_BY_ID, CARD_BY_ID, POSITIONS, SUITS, SUIT_INFO } from "@/data/deck";
import type { CategoryId, DrawnCard, Energy, Suit, TarotCardData } from "@/data/types";

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export interface PositionReading {
  position: (typeof POSITIONS)[number];
  card: TarotCardData;
  reversed: boolean;
  /** Meaning of the card in this specific position */
  meaning: string;
  /** Meaning of the card within the chosen category */
  lens: string;
  /** Short, position-specific nudge */
  note: string;
  prompt: string;
}

const POSITION_INTRO = [
  (n: string) => `In the Present Perspective position, ${n} offers a lens on what is unfolding right now.`,
  (n: string) => `In the position of What You Desire, ${n} points toward the hopes and needs that may be shaping your choices.`,
  (n: string) => `As What You May Be Overlooking, ${n} shines a light on a perspective that could be easy to miss.`,
  (n: string) => `As Your Strengths, ${n} shows a quality or resource you can draw on.`,
  (n: string) => `As What Needs Attention, ${n} highlights an area that may benefit from patience, awareness or a change in approach.`,
  (n: string) => `As Guidance Moving Forward, ${n} offers a thoughtful reflection for your next step.`,
];

const POSITION_NOTE = [
  (k1: string, k2: string) => `Ask yourself: where do ${k1} and ${k2} already appear in the situation as you see it?`,
  (k1: string) => `Ask yourself: what would it look like to honour ${k1} in a way that feels like you?`,
  (k1: string) => `Ask yourself: what might ${k1} reveal if you looked at this from a different angle?`,
  (k1: string, k2: string) => `You can lean on ${k1} and ${k2} as personal resources, even on days when they feel quiet.`,
  (k1: string) => `This is less a warning than a nudge: give ${k1} a little patience and attention.`,
  () => `Take it gently. One small action taken in this spirit is enough to begin.`,
];

type LensFn = (name: string, k1: string, k2: string, a: string) => string;

const LENS: Record<CategoryId, LensFn[]> = {
  love: [
    (n, k1, k2, a) =>
      `In relationships, ${n} draws attention to ${k1} and ${k2}. Consider how these show up in the way you communicate, where your boundaries sit, and which patterns you bring to connection. This reflects your own side of things rather than anyone else's private feelings. You might ${a}.`,
    (n, k1, k2, a) =>
      `Where connection is concerned, ${k1} and ${k2} may be worth reflecting on. Rather than guessing what another person thinks or feels, ask what you need to express and what you want to protect. ${n} suggests you might ${a}.`,
  ],
  career: [
    (n, k1, k2, a) =>
      `In work and learning, ${n} points to ${k1} and ${k2}. Think about your goals, the skills you are building and the decisions in front of you. You might ${a}.`,
    (n, k1, k2, a) =>
      `For your studies or career, notice where ${k1} and ${k2} are already part of your story. With ${n} in this spot, a practical step could be to ${a}.`,
  ],
  self: [
    (n, k1, k2, a) =>
      `As a lens on self-discovery, ${n} highlights ${k1} and ${k2} as parts of you worth getting to know. Notice your habits, values and needs with curiosity rather than judgement. You might ${a}.`,
    (n, k1, k2, a) =>
      `Within yourself, ${k1} and ${k2} seem to be asking for attention. ${n} is an invitation to understand yourself a little better; one way to begin is to ${a}.`,
  ],
  life: [
    (n, k1, k2, a) =>
      `On the wider path of your life, ${n} brings ${k1} and ${k2} into focus. Consider how they relate to the choices and crossroads you face, remembering that you remain the author of what happens next. You might ${a}.`,
    (n, k1, k2, a) =>
      `When you look at the bigger picture of your life, ${n} asks you to consider ${k1} and ${k2}. The cards do not decide anything for you; they simply offer a thoughtful pause. You could ${a}.`,
  ],
  spiritual: [
    (n, k1, k2, a) =>
      `On a spiritual level, ${n} invites reflection on ${k1} and ${k2}: what gives your life meaning, and what helps you feel connected to something larger than daily worries. You might ${a}.`,
    (n, k1, k2, a) =>
      `For your inner practice, ${n} suggests ${k1} and ${k2} as themes to sit with, whether through journalling, meditation, nature or quiet time. You might ${a}.`,
  ],
  friendships: [
    (n, k1, k2, a) =>
      `In friendships and community, ${n} brings ${k1} and ${k2} to mind. Think about how you give and receive support, and how honest you feel able to be with the people around you. You might ${a}.`,
    (n, k1, k2, a) =>
      `Among your friends, ${n} highlights ${k1} and ${k2}. Consider what makes a friendship feel mutual and safe, and how you want to show up. You might ${a}.`,
  ],
};

export function buildPositionReadings(draws: DrawnCard[], category: CategoryId): PositionReading[] {
  return draws.map((d, i) => {
    const card = CARD_BY_ID[d.cardId];
    const position = POSITIONS[i];
    const k1 = lc(card.keywords[0]);
    const k2 = lc(card.keywords[1]);
    const base = d.reversed ? card.reversed : card.upright;
    const lensFn = LENS[category][(card.number + i) % 2];
    const reversedPrefix = d.reversed
      ? `Because ${card.name} appears reversed, treat it as a softer invitation: these themes may feel blocked, delayed or turned inward, which is a prompt to look closer rather than a bad omen. `
      : "";
    return {
      position,
      card,
      reversed: d.reversed,
      meaning: `${POSITION_INTRO[i](card.name)} ${base}`,
      lens: reversedPrefix + lensFn(card.name, k1, k2, card.action),
      note: POSITION_NOTE[i](k1, k2),
      prompt: card.reflection,
    };
  });
}

// ------------------------------------------------------------------ combined reading

const ENERGY_DESC: Record<Energy, string> = {
  beginning: "fresh starts, curiosity and untapped potential",
  inner: "pause, reflection and listening inwardly",
  growth: "effort, momentum and steady building",
  balance: "choices, harmony and finding a middle path",
  upheaval: "challenge, change and release",
  fulfilment: "completion, joy and hard-earned ease",
};

const ENERGY_TITLE: Record<Energy, string> = {
  beginning: "A season of fresh starts",
  inner: "A moment for looking inward",
  growth: "A chapter of steady growth",
  balance: "A search for balance",
  upheaval: "A time of change and release",
  fulfilment: "A reading of fulfilment",
};

const ENERGY_CLOSE: Record<Energy, string> = {
  beginning: "There is room to begin, and beginners are allowed to be imperfect. Start small and keep your curiosity switched on.",
  inner: "The cards ask you to slow down. Answers may arrive through quiet reflection more readily than through effort or urgency.",
  growth: "Consistent, patient effort is the thread running through this reading. Progress here is built a little at a time.",
  balance: "This reading is about weighing, choosing and blending. You do not have to pick an extreme to find a path that feels right.",
  upheaval: "Change is part of this picture, and it need not be frightening. Being gentle with yourself while things shift is part of the wisdom here.",
  fulfilment: "There is a lot to appreciate in this reading. Notice what is already working and allow yourself to enjoy it.",
};

const RANK_THEME: Record<number, string> = {
  1: "new beginnings", 2: "choice and partnership", 3: "growth and collaboration", 4: "foundations and pauses",
  5: "challenge and change", 6: "harmony and generosity", 7: "reflection and perseverance", 8: "movement and mastery",
  9: "the final stretch", 10: "completion",
};

const CATEGORY_PROMPT: Record<CategoryId, string[]> = {
  love: [
    "Which honest conversation or boundary would help me feel more at ease in my relationships?",
    "What pattern do I notice in how I connect with others, and is it one I want to keep?",
  ],
  career: [
    "Which skill or decision would move my work or studies forward the most this month?",
    "What does success look like for me, separate from what others expect?",
  ],
  self: [
    "Which part of myself have I been neglecting, and how can I welcome it back?",
    "What do I need more of, and what do I need less of?",
  ],
  life: [
    "If I trusted myself fully, what would my next small step be?",
    "What am I holding onto that I could gently put down?",
  ],
  spiritual: [
    "What helps me feel calm, connected and quietly myself?",
    "What practice could I commit to for ten minutes a day?",
  ],
  friendships: [
    "Who do I feel most like myself around, and how can I show them appreciation?",
    "How can I ask for the support I need, or offer it with clear limits?",
  ],
};

export interface BigPicture {
  title: string;
  themes: string[];
  paragraphs: { heading: string; body: string }[];
  message: string;
  prompts: string[];
}

export function buildBigPicture(draws: DrawnCard[], category: CategoryId, question: string): BigPicture {
  const cards = draws.map((d) => ({ card: CARD_BY_ID[d.cardId], reversed: d.reversed }));
  const cat = CATEGORY_BY_ID[category];

  // --- Energies
  const energyCount = new Map<Energy, number>();
  cards.forEach(({ card }) => energyCount.set(card.energy, (energyCount.get(card.energy) ?? 0) + 1));
  const ranked = [...energyCount.entries()].sort((a, b) => b[1] - a[1]);
  const dominant = ranked[0][0];
  const secondary = ranked.find(([e]) => e !== dominant)?.[0];

  // --- Arcana & suits
  const majors = cards.filter((c) => c.card.arcana === "Major").length;
  const suitCount = new Map<Suit, number>();
  cards.forEach(({ card }) => card.suit && suitCount.set(card.suit, (suitCount.get(card.suit) ?? 0) + 1));
  const leadingSuits = SUITS.filter((s) => (suitCount.get(s) ?? 0) >= 2).sort(
    (a, b) => (suitCount.get(b) ?? 0) - (suitCount.get(a) ?? 0),
  );
  const courts = cards.filter(({ card }) => card.arcana === "Minor" && card.number >= 11);
  const reversedCards = cards.filter((c) => c.reversed);

  const patternSentences: string[] = [];

  if (majors >= 4) {
    patternSentences.push(
      `${majors} of your six cards are Major Arcana, the cards that tend to describe significant themes and turning points. This suggests the question you brought may be touching something meaningful, rather than a passing mood.`,
    );
  } else if (majors >= 2) {
    patternSentences.push(
      `${majors === 2 ? "Two" : "Three"} Major Arcana cards sit among the Minor Arcana, which often means bigger life themes are woven through day-to-day details.`,
    );
  } else if (majors === 1) {
    patternSentences.push(
      `Only one Major Arcana card appears (${cards.find((c) => c.card.arcana === "Major")!.card.name}), so it acts like a spotlight: the rest of the reading is about the everyday details that surround that theme.`,
    );
  } else {
    patternSentences.push(
      "No Major Arcana cards appeared, which usually points to everyday, practical matters you have real influence over, rather than large forces beyond your control.",
    );
  }

  if (leadingSuits.length) {
    const s = leadingSuits[0];
    const n = suitCount.get(s)!;
    patternSentences.push(
      `${n === 2 ? "Two" : n === 3 ? "Three" : String(n)} cards belong to the suit of ${s} (${SUIT_INFO[s].element}), bringing ${SUIT_INFO[s].domain} to the foreground.`,
    );
  } else if (suitCount.size >= 3) {
    patternSentences.push(
      "The Minor Arcana cards come from a variety of suits, suggesting that several areas of life (feelings, thoughts, energy and practical matters) are all in conversation.",
    );
  }

  // Repeated numbers among minors
  const numberGroups = new Map<number, string[]>();
  cards.forEach(({ card }) => {
    if (card.arcana === "Minor" && card.number <= 10) {
      numberGroups.set(card.number, [...(numberGroups.get(card.number) ?? []), card.name]);
    }
  });
  const repeated = [...numberGroups.entries()].find(([, v]) => v.length >= 2);
  if (repeated) {
    patternSentences.push(
      `${repeated[1].join(" and ")} share the same number, which echoes the theme of ${RANK_THEME[repeated[0]]}. A repeated number can feel like the cards underlining a point.`,
    );
  }
  if (courts.length >= 2) {
    patternSentences.push(
      `With ${courts.length} court cards (${courts.map((c) => c.card.name).join(", ")}), this reading may be as much about roles, attitudes and ways of showing up as it is about events. They can describe people, but also facets of yourself.`,
    );
  }
  if (reversedCards.length >= 3) {
    patternSentences.push(
      `${reversedCards.length} cards appear reversed. That can suggest a period of inner processing, where energy feels delayed or turned inward. Nothing is wrong; it simply asks for a slower, more attentive pace.`,
    );
  } else if (reversedCards.length > 0) {
    patternSentences.push(
      `${reversedCards.map((c) => c.card.name).join(" and ")} ${reversedCards.length > 1 ? "appear" : "appears"} reversed, pointing to where the energy may feel stuck, quiet or in need of extra care.`,
    );
  }

  // --- Connections between positions
  const [c1, c2, c3, c4, c5, c6] = cards;
  const kw = (c: (typeof cards)[number], i = 0) => lc(c.card.keywords[i]);

  const arc = `The reading begins with ${c1.card.name} in the present and travels toward ${c6.card.name} as guidance, a movement from ${kw(c1)} toward ${kw(c6)}. ${
    c1.card.energy === c6.card.energy
      ? `Both carry the energy of ${ENERGY_DESC[c1.card.energy]}, which gives the reading a feeling of consistency from start to finish.`
      : `Their energies differ (${ENERGY_DESC[c1.card.energy]} at the start, ${ENERGY_DESC[c6.card.energy]} ahead), hinting at a gradual shift in how you may want to approach things.`
  }`;

  const wantNeed = `What you desire (${c2.card.name}) sits beside what needs attention (${c5.card.name}). ${
    c2.card.energy === c5.card.energy
      ? `They are complementary: both speak of ${ENERGY_DESC[c2.card.energy]}, so what you hope for and what asks for care are closely linked.`
      : `They contrast: ${kw(c2)} on one side, ${kw(c5)} on the other. That tension is not a problem to solve so much as a balance to hold, and your choices can honour both.`
  }`;

  const overlookStrength = `${c3.card.name} shows what may be slipping past you, while ${c4.card.name} shows what you can already use. Your strengths of ${kw(c4)} and ${kw(c4, 1)} may be exactly what helps you notice ${kw(c3)}.`;

  const howTheyWork = `Read as a story: the first two cards set the scene (${c1.card.name} and ${c2.card.name}); the next two widen the lens (${c3.card.name} and ${c4.card.name}); the final two point toward action (${c5.card.name} and ${c6.card.name}). Together they move from noticing, to understanding, to choosing.`;

  const themes = [ENERGY_TITLE[dominant].replace(/^A (season|moment|chapter|search|time|reading) (of|for) /, "").replace(/^\w/, (m) => m.toUpperCase())];
  if (secondary) themes.push(cap(ENERGY_DESC[secondary].split(",")[0]));
  if (leadingSuits[0]) themes.push(`${leadingSuits[0]} energy`);
  if (majors >= 3) themes.push("Significant turning points");
  if (reversedCards.length >= 3) themes.push("Inner processing");

  const message = `${ENERGY_CLOSE[dominant]} For ${cat.focus}, the message is not about predicting what will happen; it is about noticing what you can influence. ${
    question.trim() ? `Keep your question in mind, "${question.trim()}", and let each card be a gentle mirror rather than a final answer.` : "Let each card be a gentle mirror rather than a final answer."
  } You remain the author of your next step.`;

  const prompts = Array.from(
    new Set([
      CATEGORY_PROMPT[category][(c1.card.number + c6.card.number) % 2],
      c3.card.reflection,
      c5.card.reflection,
      c6.card.reflection,
    ]),
  );

  return {
    title: ENERGY_TITLE[dominant],
    themes,
    paragraphs: [
      {
        heading: "Recurring themes",
        body: `Overall, this reading leans toward ${ENERGY_DESC[dominant]}${
          secondary ? `, with a thread of ${ENERGY_DESC[secondary]}` : ""
        }. ${patternSentences.join(" ")}`,
      },
      { heading: "How the story moves", body: `${arc} ${howTheyWork}` },
      { heading: "Connections between the cards", body: `${wantNeed} ${overlookStrength}` },
    ],
    message,
    prompts,
  };
}

// ------------------------------------------------------------------ download text

export function readingToText(
  draws: DrawnCard[],
  category: CategoryId,
  question: string,
  createdAt: string,
): string {
  const rs = buildPositionReadings(draws, category);
  const bp = buildBigPicture(draws, category, question);
  const lines: string[] = [];
  lines.push("FELICITY | A little clarity, written in the stars.");
  lines.push("Six-Card Reading");
  lines.push(`Date: ${new Date(createdAt).toLocaleString()}`);
  lines.push(`Category: ${CATEGORY_BY_ID[category].name}`);
  if (question.trim()) lines.push(`Question: ${question.trim()}`);
  lines.push("", "=".repeat(48), "");
  rs.forEach((r, i) => {
    lines.push(`${i + 1}. ${r.position.title}: ${r.card.name}${r.reversed ? " (reversed)" : ""}`);
    lines.push(`Keywords: ${r.card.keywords.join(", ")}`);
    lines.push(r.meaning, "", r.lens, "", `Reflect: ${r.prompt}`, "", "-".repeat(48), "");
  });
  lines.push("THE BIGGER PICTURE", bp.title, "");
  bp.paragraphs.forEach((p) => lines.push(p.heading.toUpperCase(), p.body, ""));
  lines.push("OVERALL MESSAGE", bp.message, "", "REFLECTION PROMPTS");
  bp.prompts.forEach((p) => lines.push(`- ${p}`));
  lines.push("", "Tarot readings are intended for entertainment and personal reflection. Your choices and actions shape your journey.");
  return lines.join("\n");
}

import { jsPDF } from "jspdf";
import { DECK, POSITIONS, SUITS, SUIT_INFO } from "@/data/deck";

type RGB = [number, number, number];
const BG: RGB = [248, 244, 250];
const LAV1: RGB = [232, 221, 241];
const LAV2: RGB = [216, 198, 230];
const LAV3: RGB = [185, 165, 208];
const GOLD: RGB = [214, 196, 157];
const GOLD_D: RGB = [154, 131, 83];
const INK: RGB = [51, 43, 64];
const SOFT: RGB = [119, 100, 134];

const W = 210;
const H = 297;
const M = 18;

const TITLE = "The Little Tarot Journal";

/** Builds the free journal PDF entirely in the browser. */
export function buildJournalPdf(name = ""): Blob {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let pageNo = 0;

  const fill = (c: RGB) => doc.setFillColor(c[0], c[1], c[2]);
  const stroke = (c: RGB) => doc.setDrawColor(c[0], c[1], c[2]);
  const color = (c: RGB) => doc.setTextColor(c[0], c[1], c[2]);

  const star = (cx: number, cy: number, r: number, c: RGB = GOLD) => {
    const k = r * 0.28;
    const pts: [number, number][] = [
      [cx, cy - r], [cx + k, cy - k], [cx + r, cy], [cx + k, cy + k],
      [cx, cy + r], [cx - k, cy + k], [cx - r, cy], [cx - k, cy - k],
    ];
    const rel = pts.slice(1).map((p, i) => [p[0] - pts[i][0], p[1] - pts[i][1]]);
    fill(c);
    doc.lines(rel, pts[0][0], pts[0][1], [1, 1], "F", true);
  };

  const newPage = (title: string, subtitle?: string) => {
    if (pageNo > 0) doc.addPage();
    pageNo += 1;
    fill(BG);
    doc.rect(0, 0, W, H, "F");
    fill(LAV1);
    doc.circle(W - 10, 6, 38, "F");
    fill(BG);
    doc.circle(W - 10, 6, 30, "F");
    doc.setFont("times", "bold");
    doc.setFontSize(25);
    color(INK);
    doc.text(title, M, 28);
    star(M - 6, 25, 2.2);
    if (subtitle) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      color(SOFT);
      doc.text(subtitle, M, 35, { maxWidth: W - 2 * M });
    }
    stroke(GOLD);
    doc.setLineWidth(0.5);
    doc.line(M, 40, W - M, 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    color(SOFT);
    doc.text(`FELICITY  |  ${TITLE}`, M, H - 10);
    doc.text(String(pageNo), W - M, H - 10, { align: "right" });
  };

  const text = (s: string, x: number, y: number, size = 10, c: RGB = INK, font: "helvetica" | "times" = "helvetica", style = "normal", maxWidth?: number) => {
    doc.setFont(font, style);
    doc.setFontSize(size);
    color(c);
    doc.text(s, x, y, maxWidth ? { maxWidth } : undefined);
  };

  const ruled = (x: number, y: number, w: number, n: number, gap = 8) => {
    stroke(LAV2);
    doc.setLineWidth(0.25);
    for (let i = 0; i < n; i++) doc.line(x, y + i * gap, x + w, y + i * gap);
  };

  const box = (x: number, y: number, w: number, h: number, label?: string, fillC: RGB | null = null) => {
    stroke(LAV3);
    doc.setLineWidth(0.4);
    if (fillC) {
      fill(fillC);
      doc.roundedRect(x, y, w, h, 3, 3, "FD");
    } else {
      doc.roundedRect(x, y, w, h, 3, 3, "S");
    }
    if (label) text(label.toUpperCase(), x + 4, y + 6, 7.5, GOLD_D, "helvetica", "bold");
  };

  // ---------------------------------------------------------------- 1. Cover
  pageNo += 1;
  fill(LAV1);
  doc.rect(0, 0, W, H, "F");
  fill(LAV2);
  doc.circle(W / 2, 120, 78, "F");
  fill(BG);
  doc.circle(W / 2, 120, 66, "F");
  fill(GOLD);
  doc.circle(W / 2 - 4, 120, 38, "F");
  fill(BG);
  doc.circle(W / 2 + 8, 114, 34, "F");
  star(W / 2 + 22, 98, 8);
  star(W / 2 - 52, 80, 4);
  star(W / 2 + 56, 150, 3.5);
  star(W / 2 - 40, 170, 3);
  text("F E L I C I T Y", W / 2 - 24, 225, 13, GOLD_D, "times", "bold");
  doc.setFont("times", "bold");
  doc.setFontSize(34);
  color(INK);
  doc.text("The Little Tarot", W / 2, 245, { align: "center" });
  doc.text("Journal", W / 2, 258, { align: "center" });
  doc.setFont("times", "italic");
  doc.setFontSize(14);
  color(SOFT);
  doc.text("A little clarity, written in the stars.", W / 2, 272, { align: "center" });
  if (name) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`This journal belongs to ${name}`, W / 2, 284, { align: "center" });
  }

  // ---------------------------------------------------------------- 2. How to use
  newPage("Welcome, and how to use this journal", "A gentle space to record what the cards stir up in you.");
  const intro = [
    "Tarot is a mirror for reflection: it does not predict a fixed future. These pages are here to help you slow down, notice patterns and write down what feels true.",
    "Inside you will find:",
  ];
  text(intro[0], M, 52, 11, INK, "helvetica", "normal", W - 2 * M);
  text(intro[1], M, 74, 11, INK, "helvetica", "bold");
  const contents = [
    "Intention-setting pages to begin each week or reading",
    "A 31-day Daily Card Tracker",
    "Tarot reflection pages",
    "Six-card reading templates with all six positions",
    "A Major Arcana cheat sheet (all 22 cards)",
    "Minor Arcana and four-suit reference pages",
    "Personal reflection pages to close a month",
  ];
  contents.forEach((c, i) => {
    star(M + 2, 83 + i * 10 - 1.2, 1.8);
    text(c, M + 8, 83 + i * 10, 11, SOFT);
  });
  box(M, 164, W - 2 * M, 60, "A small ritual to begin", LAV1);
  text("1. Take three slow breaths and set down what you are carrying.", M + 6, 180, 10.5, INK);
  text("2. Write the date and one word for how you feel today.", M + 6, 190, 10.5, INK);
  text("3. Draw a card (or open the FELICITY Daily Card page) and look before you read.", M + 6, 200, 10.5, INK);
  text("4. Write what you notice first. Then read its meaning and compare.", M + 6, 210, 10.5, INK);
  text("Tarot readings are for entertainment and personal reflection. Your choices shape your journey.", M, 245, 9, SOFT, "helvetica", "italic", W - 2 * M);

  // ---------------------------------------------------------------- 3. Intention pages (x2)
  for (let p = 0; p < 2; p++) {
    newPage(p === 0 ? "Setting my intention" : "Setting my intention (again)", "Choose a word, a question and one small action.");
    box(M, 48, W - 2 * M, 30, "My intention word");
    box(M, 84, W - 2 * M, 50, "The question I'd like to reflect on");
    ruled(M + 4, 108, W - 2 * M - 8, 3, 9);
    box(M, 140, (W - 2 * M) / 2 - 3, 60, "What I'm feeling right now");
    ruled(M + 4, 160, (W - 2 * M) / 2 - 11, 4, 9);
    box(W / 2 + 3, 140, (W - 2 * M) / 2 - 3, 60, "What I'd love to understand");
    ruled(W / 2 + 7, 160, (W - 2 * M) / 2 - 11, 4, 9);
    box(M, 206, W - 2 * M, 40, "One small action I'll take this week");
    ruled(M + 4, 224, W - 2 * M - 8, 2, 9);
    text("Date: ____ / ____ / ________", M, 262, 10, SOFT);
  }

  // ---------------------------------------------------------------- 4. Daily card tracker (2 pages)
  const trackerCols = [["Day", 14], ["Card drawn", 46], ["Keywords I noticed", 52], ["How it showed up today", 60]] as const;
  for (let p = 0; p < 2; p++) {
    newPage("Daily card tracker", p === 0 ? "Days 1 to 16" : "Days 17 to 31");
    const days = p === 0 ? 16 : 15;
    const start = p === 0 ? 1 : 17;
    let x = M;
    fill(LAV1);
    doc.roundedRect(M, 46, W - 2 * M, 9, 2, 2, "F");
    trackerCols.forEach(([label, w]) => {
      text(label.toUpperCase(), x + 2, 52, 7.5, GOLD_D, "helvetica", "bold");
      x += w;
    });
    for (let i = 0; i < days; i++) {
      const y = 56 + i * 12.8;
      stroke(LAV2);
      doc.setLineWidth(0.25);
      doc.line(M, y + 12.8, W - M, y + 12.8);
      text(String(start + i), M + 4, y + 8, 11, SOFT, "times", "bold");
    }
    let cx = M;
    stroke(LAV2);
    trackerCols.forEach(([, w], i) => {
      cx += w;
      if (i < trackerCols.length - 1) doc.line(cx, 56, cx, 56 + days * 12.8);
    });
  }

  // ---------------------------------------------------------------- 5. Reflection pages (2)
  const reflectionPrompts: [string, string[]][] = [
    ["Tarot reflection", ["The card that caught my attention first was...", "What I see in the picture (colours, figures, mood):", "How this card connects to something in my life:", "A question this card leaves me with:"]],
    ["Tarot reflection", ["The card or reading I'm reflecting on:", "What surprised me:", "What feels comforting or encouraging:", "What I'd like to do differently, if anything:"]],
  ];
  reflectionPrompts.forEach(([title, prompts], idx) => {
    newPage(title, idx === 0 ? "Slow down and describe what you see before you read the meaning." : "Return to a card or a reading and see what has shifted.");
    prompts.forEach((p, i) => {
      const y = 48 + i * 52;
      text(p, M, y, 10.5, INK, "helvetica", "bold");
      ruled(M, y + 9, W - 2 * M, 4, 9);
    });
    text("Date: ____ / ____ / ________", M, 262, 10, SOFT);
  });

  // ---------------------------------------------------------------- 6. Six-card templates (2)
  for (let t = 0; t < 2; t++) {
    newPage("Six-card reading template", "Choose six cards, place them in order and write what each one brings.");
    text("My question:", M, 50, 10.5, INK, "helvetica", "bold");
    ruled(M + 26, 50, W - 2 * M - 26, 1);
    const cw = (W - 2 * M - 12) / 3;
    POSITIONS.forEach((pos, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = M + col * (cw + 6);
      const y = 60 + row * 70;
      box(x, y, cw, 52, undefined, LAV1);
      text(`${pos.id}`, x + cw / 2 - 1.5, y + 28, 22, LAV3, "times", "bold");
      text(pos.title, x, y + 58, 8.5, INK, "helvetica", "bold", cw);
      text("Card: ____________", x, y + 63.5, 8, SOFT);
    });
    text("What the cards say together (The Bigger Picture):", M, 208, 10.5, INK, "helvetica", "bold");
    ruled(M, 218, W - 2 * M, 4, 9);
    text("One next step I'd like to take:", M, 262, 10.5, INK, "helvetica", "bold");
    ruled(M + 52, 262, W - 2 * M - 52, 1);
  }

  // ---------------------------------------------------------------- 7. Major Arcana cheat sheet
  newPage("Major Arcana cheat sheet", "The 22 cards of the big life themes, from The Fool (0) to The World (XXI).");
  const majors = DECK.filter((c) => c.arcana === "Major");
  majors.forEach((c, i) => {
    const y = 46 + i * 10.6;
    if (i % 2 === 0) {
      fill([243, 236, 248]);
      doc.rect(M, y - 5.6, W - 2 * M, 10.2, "F");
    }
    text(c.numeral, M + 2, y + 0.8, 10, GOLD_D, "times", "bold");
    text(c.name, M + 16, y + 0.8, 10.5, INK, "times", "bold");
    text(c.keywords.slice(0, 3).join(", "), M + 66, y + 0.8, 9, SOFT);
  });

  // ---------------------------------------------------------------- 8. Minor arcana + suits
  newPage("The four suits", "The 56 cards of the Minor Arcana describe everyday life, in four elements.");
  SUITS.forEach((s, i) => {
    const y = 48 + i * 52;
    const info = SUIT_INFO[s];
    box(M, y, W - 2 * M, 46, undefined, i % 2 ? [243, 236, 248] : LAV1);
    text(`${s}`, M + 6, y + 12, 18, INK, "times", "bold");
    text(`Element: ${info.element}`, M + 6, y + 19, 9, GOLD_D, "helvetica", "bold");
    text(`Everyday themes: ${info.domain}.`, M + 6, y + 27, 10, SOFT, "helvetica", "normal", W - 2 * M - 12);
    text(`In my own words, ${s} feel like:  ______________________________________`, M + 6, y + 39, 9, SOFT);
  });

  newPage("Numbers and court cards", "A quick guide to what each rank tends to mean, in every suit.");
  const ranks: [string, string][] = [
    ["Ace", "A seed of potential; a fresh beginning"],
    ["Two", "Choices, partnership, balance"],
    ["Three", "Early growth and collaboration"],
    ["Four", "Foundations; a pause to consolidate"],
    ["Five", "Challenge or change that stretches you"],
    ["Six", "Harmony, generosity, easier ground"],
    ["Seven", "Reflection, assessment, perseverance"],
    ["Eight", "Movement, mastery, effort at work"],
    ["Nine", "The final stretch; achievement and fatigue"],
    ["Ten", "A cycle completes; its lessons remain"],
    ["Page", "The curious student; messages and new interests"],
    ["Knight", "Energy of pursuit; how you move toward a goal"],
    ["Queen", "Inward, mature mastery of the suit"],
    ["King", "Outward mastery: leadership and responsibility"],
  ];
  ranks.forEach(([r, d], i) => {
    const y = 50 + i * 15.5;
    if (i % 2 === 0) {
      fill([243, 236, 248]);
      doc.rect(M, y - 6, W - 2 * M, 13, "F");
    }
    text(r, M + 4, y + 1, 13, INK, "times", "bold");
    text(d, M + 34, y + 1, 10.5, SOFT);
  });
  text("Upright cards flow with their theme; reversed cards invite you to look at where that energy feels blocked or turned inward.", M, 272, 9, SOFT, "helvetica", "italic", W - 2 * M);

  // ---------------------------------------------------------------- 9. Personal reflection pages (2)
  const personal: [string, string[]][] = [
    ["Personal reflection: this month", ["Three moments I'm grateful for:", "Themes that kept appearing in my cards:", "Something I learned about myself:", "What I'd like to carry into next month:"]],
    ["Personal reflection: free page", ["A letter to my future self:", "Things I'd like to let go of:", "Things I'd like to invite in:", "A few words for the cards that stayed with me:"]],
  ];
  personal.forEach(([title, prompts]) => {
    newPage(title, "There is no right way to fill this in. Write whatever feels true.");
    prompts.forEach((p, i) => {
      const y = 48 + i * 52;
      text(p, M, y, 10.5, INK, "helvetica", "bold");
      ruled(M, y + 9, W - 2 * M, 4, 9);
    });
    star(W / 2, 270, 4);
  });

  return doc.output("blob");
}

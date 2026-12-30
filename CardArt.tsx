import { motion } from "framer-motion";
import type { TarotCardData } from "@/data/types";
import { C, MAJOR_EMBLEMS, Sparkles, SuitSymbol, star4 } from "./Emblems";

const SUIT_BG: Record<string, [string, string]> = {
  Major: ["#FCF8EE", "#E8DDF1"],
  Wands: ["#FCF5E4", "#EEDFBB"],
  Cups: ["#F6EFFB", "#D8C6E6"],
  Swords: ["#F3F0F8", "#C8BBDA"],
  Pentacles: ["#FBF4E2", "#E3D3A8"],
};
const SUIT_ROBE: Record<string, string> = {
  Wands: "#D6C49D",
  Cups: "#B9A5D0",
  Swords: "#8D7A9E",
  Pentacles: "#C9B27C",
};

type SuitName = "Wands" | "Cups" | "Swords" | "Pentacles";

const PIPS: Record<number, { s: number; pts: [number, number][] }> = {
  1: { s: 2.3, pts: [[0, 0]] },
  2: { s: 1.35, pts: [[0, -48], [0, 48]] },
  3: { s: 1.0, pts: [[0, -64], [0, 0], [0, 64]] },
  4: { s: 1.3, pts: [[-30, -50], [30, -50], [-30, 50], [30, 50]] },
  5: { s: 1.05, pts: [[-34, -56], [34, -56], [0, 0], [-34, 56], [34, 56]] },
  6: { s: 1.0, pts: [[-30, -66], [30, -66], [-30, 0], [30, 0], [-30, 66], [30, 66]] },
  7: { s: 1.0, pts: [[-30, -66], [30, -66], [0, -33], [-30, 0], [30, 0], [-30, 66], [30, 66]] },
  8: { s: 0.95, pts: [[-30, -66], [30, -66], [0, -33], [-30, 0], [30, 0], [0, 33], [-30, 66], [30, 66]] },
  9: { s: 0.75, pts: [[-34, -75], [34, -75], [-34, -25], [34, -25], [0, 0], [-34, 25], [34, 25], [-34, 75], [34, 75]] },
  10: { s: 0.75, pts: [[-34, -75], [34, -75], [0, -50], [-34, -25], [34, -25], [-34, 25], [34, 25], [0, 50], [-34, 75], [34, 75]] },
};

function Court({ suit, rank }: { suit: SuitName; rank: number }) {
  const robe = SUIT_ROBE[suit];
  const skin = "#F4E4D4";
  return (
    <g transform="translate(78,104)">
      <path d="M-62,104 V-24 A62,62 0 0 1 62,-24 V104Z" fill={robe} opacity="0.22" />
      {rank === 12 && (
        <g>
          <path d="M-50,-92 V100" stroke={C.goldD} strokeWidth="3" strokeLinecap="round" />
          <path d="M-50,-92 L-28,-84 L-50,-76Z" fill={C.gold} stroke={C.goldD} strokeWidth="1" />
        </g>
      )}
      {rank === 14 && <path d="M-50,-60 V100" stroke={C.goldD} strokeWidth="3" strokeLinecap="round" />}
      {rank === 14 && <circle cx="-50" cy="-64" r="5" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />}
      <path d="M-44,104 L-22,-6 H22 L44,104Z" fill={robe} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M-22,-6 Q0,12 22,-6" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      <path d="M-34,58 H34" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <path d={star4(0, 36, 6)} fill={C.cream} opacity="0.85" />
      {rank === 13 && <path d="M-16,-38 Q-36,0 -30,60 M16,-38 Q36,0 30,60" fill="none" stroke={C.lav1} strokeWidth="5" strokeLinecap="round" opacity="0.9" />}
      <rect x="-5" y="-12" width="10" height="9" fill={skin} />
      <circle cx="0" cy="-26" r="15" fill={skin} stroke={C.ink} strokeWidth="2" />
      <circle cx="-5.5" cy="-27" r="1.6" fill={C.ink} />
      <circle cx="5.5" cy="-27" r="1.6" fill={C.ink} />
      <path d="M-4,-20 Q0,-17 4,-20" fill="none" stroke={C.ink} strokeWidth="1.5" strokeLinecap="round" />
      {rank === 11 && (
        <g>
          <path d="M-16,-30 Q-18,-46 0,-44 Q18,-46 16,-30 Q8,-38 0,-37 Q-8,-38 -16,-30Z" fill={robe} stroke={C.ink} strokeWidth="2" />
          <path d="M8,-44 Q28,-66 18,-78 Q12,-62 4,-44" fill={C.cream} stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      )}
      {rank === 12 && (
        <g>
          <path d="M-17,-26 Q-17,-48 0,-48 Q17,-48 17,-26 Q8,-32 0,-32 Q-8,-32 -17,-26Z" fill="#D9D1E6" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M0,-48 Q-6,-68 -24,-62 Q-12,-58 -4,-46Z" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      )}
      {rank === 13 && (
        <polygon points="-15,-38 -16,-56 -8,-47 0,-60 8,-47 16,-56 15,-38" fill={C.gold} stroke={C.goldD} strokeWidth="1.8" strokeLinejoin="round" />
      )}
      {rank === 14 && (
        <g>
          <path d="M-13,-18 Q0,6 13,-18 Q0,-10 -13,-18Z" fill={C.lav5} stroke={C.ink} strokeWidth="1.2" />
          <polygon points="-17,-38 -18,-60 -9,-51 -4,-66 0,-54 4,-66 9,-51 18,-60 17,-38" fill={C.gold} stroke={C.goldD} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      )}
      <g transform="translate(44,34) scale(0.95)">
        <SuitSymbol suit={suit} />
      </g>
    </g>
  );
}

function MinorArt({ card }: { card: TarotCardData }) {
  const suit = card.suit as SuitName;
  if (card.number >= 11) return <Court suit={suit} rank={card.number} />;
  const layout = PIPS[card.number];
  return (
    <g transform="translate(78,104)">
      {card.number > 1 && (
        <path d="M-64,104 V-30 A64,64 0 0 1 64,-30 V104Z" fill={SUIT_ROBE[suit]} opacity="0.16" />
      )}
      {layout.pts.map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${layout.s})`}>
          <SuitSymbol suit={suit} />
        </g>
      ))}
    </g>
  );
}

/** The illustrated front of a tarot card. All 78 faces share one frame, palette and drawing style. */
export function CardFace({ card, className = "" }: { card: TarotCardData; className?: string }) {
  const key = card.arcana === "Major" ? "Major" : (card.suit as string);
  const [bg1, bg2] = SUIT_BG[key];
  const gid = `bg-${key}`;
  const nameSize = card.name.length > 17 ? 15.5 : card.name.length > 13 ? 17 : 19;
  const label = card.arcana === "Major" ? "MAJOR ARCANA" : `SUIT OF ${(card.suit as string).toUpperCase()}`;
  return (
    <svg
      viewBox="0 0 200 340"
      className={className}
      role="img"
      aria-label={`${card.name} tarot card illustration`}
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="197" height="337" rx="14" fill={`url(#${gid})`} stroke={C.gold} strokeWidth="3" />
      <rect x="9" y="9" width="182" height="322" rx="9" fill="none" stroke={C.goldD} strokeWidth="0.8" opacity="0.6" />
      <text
        x="100"
        y="39"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="600"
        fontSize={card.numeral.length > 3 ? 17 : 22}
        fill={C.ink}
      >
        {card.numeral}
      </text>
      <path d={star4(40, 33, 6)} fill={C.gold} />
      <path d={star4(160, 33, 6)} fill={C.gold} />
      <g transform="translate(22,50)">
        <rect width="156" height="208" rx="12" fill="white" opacity="0.5" stroke={C.lav2} strokeWidth="1.2" />
        {card.arcana === "Major" ? (
          <g>
            <circle cx="78" cy="104" r="72" fill="none" stroke={C.lav2} strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />
            <Sparkles points={[[18, 22, 4], [138, 30, 3], [20, 188, 3], [138, 182, 4], [136, 108, 2.5]]} />
            <g transform="translate(8,34) scale(1.4)" fill="none">{MAJOR_EMBLEMS[card.id]}</g>
          </g>
        ) : (
          <g>
            <Sparkles points={[[16, 20, 3.5], [140, 24, 3], [16, 190, 3], [140, 188, 3.5]]} />
            <MinorArt card={card} />
          </g>
        )}
      </g>
      <rect x="18" y="268" width="164" height="54" rx="10" fill="white" opacity="0.6" stroke={C.lav2} strokeWidth="1" />
      <text
        x="100"
        y="293"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize={nameSize}
        fill={C.ink}
      >
        {card.name}
      </text>
      <text x="100" y="311" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="8" letterSpacing="2" fill="#776486">
        {label}
      </text>
    </svg>
  );
}

const BACK_STARS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 5; c++) {
      const x = 28 + c * 36 + (r % 2 ? 18 : 0);
      const y = 34 + r * 34;
      const dx = x - 100;
      const dy = y - 170;
      if (x > 176 || Math.hypot(dx, dy) < 66) continue;
      out.push([x, y, (r + c) % 3 === 0 ? 4.5 : 2.2]);
    }
  }
  return out;
})();

/** The shared card back: lavender, antique gold, a quiet moon and stars. */
export function CardBack({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 340"
      className={className}
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="backGrad" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#D8C6E6" />
          <stop offset="0.55" stopColor="#B9A5D0" />
          <stop offset="1" stopColor="#8D7A9E" />
        </linearGradient>
        <radialGradient id="backGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F8F4FA" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F8F4FA" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1.5" y="1.5" width="197" height="337" rx="14" fill="url(#backGrad)" stroke={C.gold} strokeWidth="3" />
      <rect x="10" y="10" width="180" height="320" rx="9" fill="none" stroke={C.gold} strokeWidth="1.2" />
      <rect x="16" y="16" width="168" height="308" rx="6" fill="none" stroke={C.gold} strokeWidth="0.6" opacity="0.7" />
      {BACK_STARS.map(([x, y, r], i) =>
        r > 3 ? (
          <path key={i} d={star4(x, y, r)} fill={C.gold} opacity="0.9" />
        ) : (
          <circle key={i} cx={x} cy={y} r={r} fill="#F8F4FA" opacity="0.6" />
        ),
      )}
      {[[30, 30], [170, 30], [30, 310], [170, 310]].map(([x, y], i) => (
        <path key={i} d={star4(x, y, 7)} fill={C.gold} />
      ))}
      <circle cx="100" cy="170" r="66" fill="url(#backGlow)" />
      <circle cx="100" cy="170" r="56" fill="none" stroke={C.gold} strokeWidth="1.6" />
      <circle cx="100" cy="170" r="50" fill="none" stroke={C.gold} strokeWidth="0.8" strokeDasharray="1.5 4" strokeLinecap="round" />
      <path d="M108,138 A32,32 0 1 0 108,202 A25,25 0 1 1 108,138Z" fill={C.gold} stroke="#B99D5C" strokeWidth="1" />
      <path d={star4(118, 160, 9, 0.28)} fill="#F8F4FA" />
      <path d={star4(88, 190, 4, 0.3)} fill="#F8F4FA" opacity="0.85" />
    </svg>
  );
}

interface TarotCardProps {
  card?: TarotCardData;
  faceUp?: boolean;
  reversed?: boolean;
  className?: string;
  delay?: number;
}

/** A tarot card with a 3D flip between its back and illustrated face. */
export function TarotCard({ card, faceUp = false, reversed = false, className = "", delay = 0 }: TarotCardProps) {
  return (
    <div
      className={`flip-scene relative w-full ${className}`}
      style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%", boxShadow: "0 14px 28px -14px rgba(110,90,140,0.55)" }}
    >
      <motion.div
        className="flip-inner"
        initial={false}
        animate={{ rotateY: faceUp ? 180 : 0 }}
        transition={{ duration: 0.85, delay, ease: [0.4, 0.1, 0.2, 1] }}
      >
        <div className="flip-face">
          <CardBack />
        </div>
        <div className="flip-face flip-back">
          {card && (
            <div style={{ width: "100%", height: "100%", transform: reversed ? "rotate(180deg)" : undefined }}>
              <CardFace card={card} />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

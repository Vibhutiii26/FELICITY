import type { ReactNode } from "react";

export const C = {
  ink: "#6B5880",
  gold: "#D6C49D",
  goldD: "#B99D5C",
  lav1: "#E8DDF1",
  lav2: "#D8C6E6",
  lav3: "#B9A5D0",
  lav5: "#8D7A9E",
  cream: "#FBF6EC",
};

const line = { stroke: C.ink, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Four-pointed sparkle */
export const star4 = (cx: number, cy: number, r: number, k = 0.3) =>
  `M${cx},${cy - r} Q${cx + r * k},${cy - r * k} ${cx + r},${cy} Q${cx + r * k},${cy + r * k} ${cx},${cy + r} Q${cx - r * k},${cy + r * k} ${cx - r},${cy} Q${cx - r * k},${cy - r * k} ${cx},${cy - r}Z`;

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};

const polyStar = (cx: number, cy: number, R: number, r: number, n: number, rot = -90) =>
  Array.from({ length: n * 2 }, (_, i) => polar(cx, cy, i % 2 ? r : R, rot + (i * 180) / n).map((v) => v.toFixed(1)).join(",")).join(" ");

const pentagram = (cx: number, cy: number, R: number, rot = -90) => {
  const pts = Array.from({ length: 5 }, (_, i) => polar(cx, cy, R, rot + i * 72));
  const order = [0, 2, 4, 1, 3, 0];
  return order.map((i, k) => `${k ? "L" : "M"}${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`).join(" ");
};

const Sparkle = ({ x, y, r = 4 }: { x: number; y: number; r?: number }) => (
  <path d={star4(x, y, r)} fill={C.gold} stroke={C.goldD} strokeWidth={0.6} />
);

/** 22 hand-built emblems on a 100x100 canvas, one for every Major Arcana card. */
export const MAJOR_EMBLEMS: Record<string, ReactNode> = {
  "the-fool": (
    <g>
      <circle cx="74" cy="24" r="11" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
      <polygon points="0,68 56,68 66,100 0,100" fill={C.lav2} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M26,46 L14,72 L38,72 Z" fill={C.lav3} {...line} />
      <circle cx="26" cy="38" r="7" fill={C.cream} {...line} />
      <path d="M34,52 L50,32" {...line} />
      <circle cx="53" cy="28" r="6" fill={C.gold} stroke={C.ink} strokeWidth="2" />
      <circle cx="20" cy="60" r="3" fill="white" stroke={C.ink} strokeWidth="1.2" />
      <path d="M62,88 q6,-10 12,0 q6,-10 12,0" {...line} strokeWidth="1.5" />
    </g>
  ),
  "the-magician": (
    <g>
      <path d="M50,32 L32,68 L68,68 Z" fill={C.lav2} opacity="0.8" />
      <path d="M50,18 C58,6 74,6 74,18 C74,30 58,30 50,18 C42,6 26,6 26,18 C26,30 42,30 50,18 Z" {...line} stroke={C.goldD} strokeWidth="3" />
      <path d="M50,32 V62" {...line} strokeWidth="3" />
      <circle cx="50" cy="32" r="3" fill={C.gold} stroke={C.ink} strokeWidth="1.5" />
      <rect x="14" y="72" width="72" height="8" rx="3" fill={C.lav3} {...line} />
      <path d="M22,70 q4,-10 8,0z" fill={C.lav1} {...line} strokeWidth="1.5" />
      <circle cx="42" cy="66" r="4.5" fill={C.gold} stroke={C.ink} strokeWidth="1.5" />
      <path d="M58,70 L58,56" {...line} strokeWidth="2.5" />
      <path d="M72,70 V58" {...line} stroke={C.goldD} strokeWidth="3" />
      <path d="M14,92 H86" {...line} strokeWidth="1.5" opacity="0.5" />
    </g>
  ),
  "the-high-priestess": (
    <g>
      <rect x="12" y="14" width="16" height="76" rx="3" fill={C.lav5} {...line} />
      <rect x="72" y="14" width="16" height="76" rx="3" fill={C.lav1} {...line} />
      <path d="M28,20 Q50,32 72,20 V90 H28 Z" fill={C.lav2} opacity="0.6" />
      <path d="M50,28 A16,16 0 1 0 50,62 A12.5,12.5 0 1 1 50,28Z" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
      <path d={star4(50, 18, 5)} fill={C.gold} stroke={C.goldD} strokeWidth="0.8" />
      <rect x="38" y="72" width="24" height="10" rx="2" fill={C.cream} {...line} strokeWidth="1.5" />
      <path d="M42,76 H58 M42,79 H54" {...line} strokeWidth="1" />
    </g>
  ),
  "the-empress": (
    <g>
      <circle cx="50" cy="38" r="17" fill={C.lav1} {...line} strokeWidth="3" />
      <path d="M50,55 V86 M38,70 H62" {...line} strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const [x, y] = polar(50, 38, 27, -160 + i * 23.3);
        return <path key={i} d={star4(x, y, 3.5)} fill={C.gold} stroke={C.goldD} strokeWidth="0.6" />;
      })}
      <path d="M16,92 Q10,70 20,50" {...line} stroke={C.goldD} />
      <path d="M84,92 Q90,70 80,50" {...line} stroke={C.goldD} />
      <ellipse cx="14" cy="66" rx="3" ry="6" fill={C.gold} transform="rotate(-20 14 66)" />
      <ellipse cx="86" cy="66" rx="3" ry="6" fill={C.gold} transform="rotate(20 86 66)" />
      <ellipse cx="17" cy="56" rx="3" ry="6" fill={C.gold} transform="rotate(-20 17 56)" />
      <ellipse cx="83" cy="56" rx="3" ry="6" fill={C.gold} transform="rotate(20 83 56)" />
    </g>
  ),
  "the-emperor": (
    <g>
      <polygon points="36,18 40,8 46,16 50,6 54,16 60,8 64,18" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M22,90 V32 H36 V52 H64 V32 H78 V90 Z" fill={C.lav2} {...line} />
      <path d="M36,52 V90 M64,52 V90" {...line} strokeWidth="1" opacity="0.5" />
      <circle cx="28" cy="25" r="6" {...line} />
      <circle cx="72" cy="25" r="6" {...line} />
      <circle cx="50" cy="38" r="9" fill={C.gold} stroke={C.goldD} strokeWidth="1.8" />
      <path d="M50,47 V74 M43,56 H57" {...line} strokeWidth="2.5" />
      <path d="M26,90 H74" {...line} strokeWidth="2.5" />
    </g>
  ),
  "the-hierophant": (
    <g>
      <path d="M50,8 V80" {...line} strokeWidth="3" />
      <path d="M42,20 H58 M38,32 H62 M33,44 H67" {...line} strokeWidth="3" />
      <circle cx="28" cy="68" r="6" fill={C.gold} stroke={C.goldD} strokeWidth="2" />
      <circle cx="72" cy="68" r="6" fill={C.lav2} stroke={C.ink} strokeWidth="2" />
      <path d="M32,72 L50,90 M68,72 L50,90" {...line} />
      <path d="M44,88 H48 M52,88 H56" {...line} strokeWidth="3" />
      <circle cx="16" cy="88" r="3.5" fill={C.lav3} {...line} strokeWidth="1.5" />
      <circle cx="84" cy="88" r="3.5" fill={C.lav3} {...line} strokeWidth="1.5" />
    </g>
  ),
  "the-lovers": (
    <g>
      <path d="M22,30 Q50,0 78,30" {...line} stroke={C.goldD} />
      <path d="M30,34 Q50,14 70,34" {...line} stroke={C.gold} />
      <path d={star4(50, 22, 8)} fill={C.gold} stroke={C.goldD} strokeWidth="1" />
      <circle cx="38" cy="62" r="22" fill={C.lav2} opacity="0.7" {...line} />
      <circle cx="62" cy="62" r="22" fill={C.gold} opacity="0.45" {...line} />
      <path d="M50,76 C38,66 40,56 46,56 C48,56 50,58 50,60 C50,58 52,56 54,56 C60,56 62,66 50,76Z" fill="white" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
    </g>
  ),
  "the-chariot": (
    <g>
      <path d="M16,28 Q50,0 84,28" {...line} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={star4(24 + i * 13, 22 - Math.sin((i / 4) * Math.PI) * 10 + 2, 3.5)} fill={C.gold} stroke={C.goldD} strokeWidth="0.6" />
      ))}
      <path d="M22,26 V58 M78,26 V58" {...line} />
      <rect x="14" y="56" width="72" height="22" rx="5" fill={C.lav3} {...line} />
      <circle cx="50" cy="66" r="6" fill={C.gold} stroke={C.ink} strokeWidth="1.5" />
      <path d="M38,66 H44 M56,66 H62" {...line} strokeWidth="2" />
      {[30, 70].map((x) => (
        <g key={x}>
          <circle cx={x} cy="84" r="9" fill={C.lav1} {...line} />
          <path d={`M${x - 9},84 H${x + 9} M${x},75 V93 M${x - 6},78 L${x + 6},90 M${x + 6},78 L${x - 6},90`} {...line} strokeWidth="1" />
        </g>
      ))}
      <path d="M2,62 L10,56 L10,68Z M98,62 L90,56 L90,68Z" fill={C.lav5} {...line} strokeWidth="1.5" />
    </g>
  ),
  strength: (
    <g>
      <path d="M50,12 C57,2 68,2 68,12 C68,22 57,22 50,12 C43,2 32,2 32,12 C32,22 43,22 50,12Z" {...line} stroke={C.goldD} strokeWidth="2.5" />
      <polygon points={polyStar(50, 58, 36, 28, 14)} fill={C.gold} stroke={C.goldD} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="60" r="20" fill={C.cream} {...line} />
      <circle cx="43" cy="56" r="2" fill={C.ink} />
      <circle cx="57" cy="56" r="2" fill={C.ink} />
      <path d="M46,64 L50,60 L54,64 Z" fill={C.lav3} {...line} strokeWidth="1.5" />
      <path d="M42,70 Q50,76 58,70" {...line} strokeWidth="1.5" />
      <path d="M50,64 V70" {...line} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={22 + i * 11.2} cy="94" r="2.8" fill="white" stroke={C.ink} strokeWidth="1.2" />
      ))}
    </g>
  ),
  "the-hermit": (
    <g>
      <polygon points="0,92 30,60 56,92" fill={C.lav1} {...line} strokeWidth="1.5" />
      <polygon points="40,92 72,52 100,92" fill={C.lav2} {...line} strokeWidth="1.5" />
      <path d="M74,18 V92" {...line} strokeWidth="3" />
      <path d="M30,92 L42,56 Q50,50 58,56 L70,92 Z" fill={C.lav5} opacity="0.85" {...line} />
      <path d="M44,34 Q50,18 56,34" {...line} />
      <path d="M38,34 H62 L58,60 H42 Z" fill={C.cream} {...line} />
      <polygon points={polyStar(50, 47, 9, 5, 6)} fill={C.gold} stroke={C.goldD} strokeWidth="1" />
      <path d="M50,18 V12" {...line} />
    </g>
  ),
  "wheel-of-fortune": (
    <g>
      <circle cx="50" cy="50" r="40" fill={C.lav1} {...line} strokeWidth="3" />
      <circle cx="50" cy="50" r="28" {...line} />
      {Array.from({ length: 8 }, (_, i) => {
        const [x1, y1] = polar(50, 50, 10, i * 45);
        const [x2, y2] = polar(50, 50, 40, i * 45);
        const [cx, cy] = polar(50, 50, 34, i * 45 + 22.5);
        return (
          <g key={i}>
            <path d={`M${x1},${y1} L${x2},${y2}`} {...line} strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="2.5" fill={C.goldD} />
          </g>
        );
      })}
      <circle cx="50" cy="50" r="11" fill={C.gold} stroke={C.goldD} strokeWidth="2" />
      <path d={star4(50, 50, 6, 0.35)} fill="white" />
    </g>
  ),
  justice: (
    <g>
      <circle cx="50" cy="14" r="6" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
      <path d="M20,30 H80" {...line} strokeWidth="2.5" />
      {[20, 80].map((x) => (
        <g key={x}>
          <path d={`M${x},30 L${x - 10},54 M${x},30 L${x + 10},54`} {...line} strokeWidth="1.3" />
          <path d={`M${x - 14},54 Q${x},70 ${x + 14},54 Z`} fill={C.lav2} {...line} strokeWidth="1.8" />
        </g>
      ))}
      <path d="M50,24 V90" {...line} strokeWidth="3" />
      <path d="M40,72 H60" {...line} strokeWidth="4" stroke={C.goldD} />
      <path d="M50,24 L46,44 H54 Z" fill={C.lav1} {...line} strokeWidth="1" />
      <path d="M28,92 H72" {...line} strokeWidth="2" opacity="0.6" />
    </g>
  ),
  "the-hanged-man": (
    <g>
      <path d="M14,92 V12 H86 V92" {...line} strokeWidth="3.5" stroke={C.lav5} />
      <path d="M50,12 V26" {...line} />
      <path d="M50,26 L42,44 M50,26 L58,44" {...line} strokeWidth="2.5" />
      <path d="M40,44 H60 L54,70 H46 Z" fill={C.lav3} {...line} />
      <circle cx="50" cy="78" r="8" fill={C.cream} {...line} />
      <circle cx="50" cy="78" r="13" {...line} stroke={C.goldD} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M44,56 L38,66 M56,56 L62,66" {...line} strokeWidth="2" />
    </g>
  ),
  death: (
    <g>
      <path d="M12,70 A38,38 0 0 1 88,70 Z" fill={C.gold} opacity="0.55" />
      {Array.from({ length: 9 }, (_, i) => {
        const [x1, y1] = polar(50, 70, 42, 180 + i * 22.5);
        const [x2, y2] = polar(50, 70, 52, 180 + i * 22.5);
        return <path key={i} d={`M${x1},${y1} L${x2},${y2}`} {...line} stroke={C.goldD} strokeWidth="2" />;
      })}
      <path d="M4,70 H96" {...line} />
      <rect x="10" y="38" width="12" height="32" fill={C.lav3} {...line} strokeWidth="1.8" />
      <rect x="78" y="38" width="12" height="32" fill={C.lav3} {...line} strokeWidth="1.8" />
      <path d="M14,70 V90 M86,70 V90" {...line} />
      {Array.from({ length: 5 }, (_, i) => {
        const [x, y] = polar(50, 40, 8, -90 + i * 72);
        return <circle key={i} cx={x} cy={y} r="6.5" fill="white" stroke={C.ink} strokeWidth="1.6" />;
      })}
      <circle cx="50" cy="40" r="3.5" fill={C.gold} />
      <path d="M50,48 V90" {...line} />
      <path d="M40,80 Q50,70 50,76 Q50,70 60,80" {...line} strokeWidth="1.5" />
    </g>
  ),
  temperance: (
    <g>
      <path d="M18,24 Q50,-6 82,24" {...line} stroke={C.goldD} />
      <circle cx="50" cy="16" r="5" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
      <path d="M14,34 H38 C38,52 32,58 26,58 C20,58 14,52 14,34Z" fill={C.lav2} {...line} />
      <path d="M26,58 V66 M20,66 H32" {...line} />
      <path d="M62,64 H86 C86,82 80,88 74,88 C68,88 62,82 62,64Z" fill={C.lav2} {...line} />
      <path d="M74,88 V94 M68,94 H80" {...line} />
      <path d="M30,34 C46,20 60,40 70,62" {...line} stroke={C.lav5} strokeWidth="3" strokeDasharray="2 4" />
      <path d={star4(50, 56, 5)} fill={C.gold} stroke={C.goldD} strokeWidth="0.6" />
    </g>
  ),
  "the-devil": (
    <g>
      <path d="M32,24 L36,6 L44,20 M68,24 L64,6 L56,20" {...line} />
      <circle cx="50" cy="48" r="30" fill={C.lav1} {...line} strokeWidth="2.5" />
      <path d={pentagram(50, 50, 22, 90)} {...line} stroke={C.goldD} strokeWidth="3" />
      {[24, 50, 76].map((x, i) => (
        <ellipse key={i} cx={x} cy={i === 1 ? 92 : 88} rx="6" ry="3.5" {...line} strokeWidth="1.8" />
      ))}
      <path d="M30,88 H44 M56,92 H70" {...line} strokeWidth="1.8" />
    </g>
  ),
  "the-tower": (
    <g>
      <path d="M6,94 Q30,72 50,78 Q70,72 94,94 Z" fill={C.lav1} {...line} strokeWidth="1.5" />
      <path d="M36,82 L40,28 H60 L64,82 Z" fill={C.lav2} {...line} />
      <path d="M38,28 V18 H45 V24 H55 V18 H62 V28" fill={C.lav3} {...line} />
      {[44, 56].map((y, i) => (
        <rect key={i} x="46" y={y} width="8" height="9" rx="4" fill={C.gold} stroke={C.goldD} strokeWidth="1.3" />
      ))}
      <path d="M80,2 L62,34 H72 L56,62" {...line} stroke={C.goldD} strokeWidth="3.5" />
      <polygon points="14,26 18,16 24,24 28,14 32,24 38,16 40,28" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" transform="rotate(-28 26 22)" />
      <path d="M30,44 q-4,6 0,10 M70,50 q4,6 0,10" {...line} stroke={C.goldD} strokeWidth="1.5" />
    </g>
  ),
  "the-star": (
    <g>
      <polygon points={polyStar(50, 34, 26, 9, 8)} fill={C.gold} stroke={C.goldD} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="34" r="5" fill="white" opacity="0.8" />
      {[[16, 16], [84, 14], [10, 46], [90, 44], [26, 60], [74, 62], [50, 70]].map(([x, y], i) => (
        <path key={i} d={star4(x, y, 5, 0.32)} fill={C.lav1} stroke={C.lav5} strokeWidth="1" />
      ))}
      <path d="M4,80 Q15,74 26,80 T48,80 T70,80 T96,80" {...line} stroke={C.lav5} />
      <path d="M4,90 Q15,84 26,90 T48,90 T70,90 T96,90" {...line} stroke={C.lav3} />
    </g>
  ),
  "the-moon": (
    <g>
      <path d="M58,8 A27,27 0 1 0 58,62 A21,21 0 1 1 58,8Z" fill={C.gold} stroke={C.goldD} strokeWidth="1.8" />
      {[[70, 24], [78, 44], [26, 10]].map(([x, y], i) => (
        <path key={i} d={star4(x, y, 3.5)} fill={C.gold} stroke={C.goldD} strokeWidth="0.5" />
      ))}
      <rect x="8" y="56" width="16" height="36" fill={C.lav3} {...line} strokeWidth="1.8" />
      <rect x="76" y="56" width="16" height="36" fill={C.lav3} {...line} strokeWidth="1.8" />
      <path d="M8,56 V50 H12 V54 H16 V50 H20 V54 H24 M76,56 V50 H80 V54 H84 V50 H88 V54 H92" {...line} strokeWidth="1.5" />
      <path d="M50,96 Q32,84 50,76 Q68,68 50,60" {...line} stroke={C.lav5} strokeWidth="3" strokeDasharray="1 5" />
      {[34, 44, 56, 66].map((x, i) => (
        <path key={i} d={`M${x},${52 + (i % 2) * 6} q-2,5 0,8 q2,-3 0,-8`} fill={C.gold} stroke={C.goldD} strokeWidth="0.8" />
      ))}
    </g>
  ),
  "the-sun": (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const [x1, y1] = polar(50, 44, 26, i * 22.5);
        const [x2, y2] = polar(50, 44, i % 2 ? 34 : 40, i * 22.5);
        return <path key={i} d={`M${x1},${y1} L${x2},${y2}`} {...line} stroke={C.goldD} strokeWidth="2.5" />;
      })}
      <circle cx="50" cy="44" r="20" fill={C.gold} stroke={C.goldD} strokeWidth="2" />
      <circle cx="43" cy="41" r="2" fill={C.ink} />
      <circle cx="57" cy="41" r="2" fill={C.ink} />
      <path d="M42,50 Q50,58 58,50" {...line} strokeWidth="1.8" />
      <path d="M4,94 H96" {...line} strokeWidth="1.5" />
      {[16, 50, 84].map((x) => (
        <g key={x}>
          <path d={`M${x},94 V80`} {...line} stroke={C.lav5} strokeWidth="1.8" />
          <circle cx={x} cy="76" r="6" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
          <circle cx={x} cy="76" r="2.5" fill={C.lav5} />
        </g>
      ))}
    </g>
  ),
  judgement: (
    <g>
      <ellipse cx="50" cy="12" rx="32" ry="6" fill={C.lav1} opacity="0.9" />
      <path d="M12,42 H24 L62,24 V60 L24,46 H12 Z" fill={C.gold} stroke={C.goldD} strokeWidth="2" strokeLinejoin="round" />
      <rect x="28" y="52" width="14" height="14" rx="1.5" fill="white" stroke={C.ink} strokeWidth="1.5" />
      <path d="M35,55 V63 M31,58 H39" {...line} strokeWidth="1.5" />
      <path d="M68,30 Q80,42 68,54" {...line} stroke={C.goldD} />
      <path d="M76,22 Q94,42 76,62" {...line} stroke={C.gold} />
      {[24, 50, 76].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={i === 1 ? 74 : 78} r="5" fill={C.cream} {...line} strokeWidth="1.5" />
          <path d={`M${x},${i === 1 ? 80 : 84} L${x - 8},${i === 1 ? 96 : 98} H${x + 8} Z`} fill={C.lav3} {...line} strokeWidth="1.5" />
          <path d={`M${x - 6},${i === 1 ? 86 : 90} L${x - 10},${i === 1 ? 74 : 78} M${x + 6},${i === 1 ? 86 : 90} L${x + 10},${i === 1 ? 74 : 78}`} {...line} strokeWidth="1.5" />
        </g>
      ))}
    </g>
  ),
  "the-world": (
    <g>
      <ellipse cx="50" cy="50" rx="30" ry="40" {...line} stroke={C.goldD} strokeWidth="5" />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 18;
        const px = 50 + 30 * Math.cos(a);
        const py = 50 + 40 * Math.sin(a);
        return <ellipse key={i} cx={px} cy={py} rx="2.2" ry="5" fill={C.gold} stroke={C.goldD} strokeWidth="0.8" transform={`rotate(${(i * 360) / 18 + 90} ${px} ${py})`} />;
      })}
      <circle cx="50" cy="32" r="6" fill={C.cream} {...line} />
      <path d="M50,38 Q38,52 44,70 M50,38 Q62,52 56,70" fill={C.lav2} {...line} />
      <path d="M36,42 L26,30 M64,42 L74,30" {...line} strokeWidth="1.8" />
      <path d="M44,72 Q50,78 56,72" {...line} stroke={C.lav5} strokeWidth="3" />
      {[[8, 8], [92, 8], [8, 92], [92, 92]].map(([x, y], i) => (
        <path key={i} d={star4(x, y, 6)} fill={C.lav3} stroke={C.lav5} strokeWidth="1" />
      ))}
    </g>
  ),
};

// ------------------------------------------------------------------ suit symbols

/** Suit symbols centred on (0,0), roughly 40 wide by 56 tall. */
export const SuitSymbol = ({ suit }: { suit: "Wands" | "Cups" | "Swords" | "Pentacles" }) => {
  switch (suit) {
    case "Wands":
      return (
        <g>
          <path d="M0,-27 V27" stroke={C.goldD} strokeWidth="5" strokeLinecap="round" />
          <path d="M0,-27 V27" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
          <path d="M0,-6 Q-16,-8 -15,-22 Q-1,-20 0,-6Z" fill={C.lav3} stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M0,8 Q16,6 15,-8 Q1,-6 0,8Z" fill={C.lav3} stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M0,-27 Q-6,-34 0,-36 Q6,-34 0,-27Z" fill={C.lav3} stroke={C.ink} strokeWidth="1.2" />
        </g>
      );
    case "Cups":
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d="M-17,-18 H17 C17,2 9,10 0,10 C-9,10 -17,2 -17,-18Z" fill={C.lav3} stroke={C.ink} strokeWidth="2" />
          <path d="M-17,-18 H17" stroke={C.goldD} strokeWidth="3.5" />
          <path d="M0,10 V22 M-11,25 H11" stroke={C.ink} strokeWidth="2.5" />
          <path d="M-9,-10 Q-8,0 -2,4" stroke="white" strokeWidth="2" fill="none" opacity="0.7" />
        </g>
      );
    case "Swords":
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d="M0,-30 L5.5,-10 V10 H-5.5 V-10Z" fill={C.lav1} stroke={C.ink} strokeWidth="2" />
          <path d="M0,-26 V8" stroke={C.lav3} strokeWidth="1.2" />
          <path d="M-15,10 H15 V15 H-15Z" fill={C.gold} stroke={C.goldD} strokeWidth="1.5" />
          <path d="M0,15 V25" stroke={C.ink} strokeWidth="4" />
          <circle cx="0" cy="28" r="3.2" fill={C.gold} stroke={C.goldD} strokeWidth="1.2" />
        </g>
      );
    case "Pentacles":
      return (
        <g strokeLinejoin="round">
          <circle r="19" fill={C.gold} stroke={C.goldD} strokeWidth="2.5" />
          <circle r="15" fill="none" stroke={C.goldD} strokeWidth="1" opacity="0.7" />
          <path d={pentagram(0, 1, 12)} fill={C.lav1} stroke={C.ink} strokeWidth="1.6" />
        </g>
      );
  }
};

export const Sparkles = ({ points }: { points: [number, number, number?][] }) => (
  <g>
    {points.map(([x, y, r], i) => (
      <Sparkle key={i} x={x} y={y} r={r} />
    ))}
  </g>
);

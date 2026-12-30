import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { star4 } from "@/components/art/Emblems";

export function Sparkle({ className = "", size = 18, color = "#D6C49D" }: { className?: string; size?: number; color?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={star4(12, 12, 11, 0.26)} fill={color} />
    </svg>
  );
}

export function Moon({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M26,4 A17,17 0 1 0 26,36 A13,13 0 1 1 26,4Z" fill="#D6C49D" />
    </svg>
  );
}

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="logoG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#D8C6E6" />
            <stop offset="1" stopColor="#8D7A9E" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill="url(#logoG)" />
        <path d="M23,8 A12.5,12.5 0 1 0 23,32 A9.5,9.5 0 1 1 23,8Z" fill="#FBF6EC" opacity="0.95" />
        <path d={star4(27, 15, 6, 0.28)} fill="#D6C49D" />
      </svg>
      <span
        className="font-display text-[1.65rem] font-semibold leading-none"
        style={{ letterSpacing: "0.2em", color: light ? "#fff" : "#332B40" }}
      >
        FELICITY
      </span>
    </span>
  );
}

const STARS: { x: string; y: string; s: number; d: number; c?: string }[] = [
  { x: "6%", y: "14%", s: 18, d: 0 },
  { x: "92%", y: "10%", s: 26, d: 1.2 },
  { x: "14%", y: "78%", s: 14, d: 2.1 },
  { x: "88%", y: "70%", s: 18, d: 0.6 },
  { x: "48%", y: "6%", s: 12, d: 1.8 },
  { x: "70%", y: "90%", s: 12, d: 2.6 },
  { x: "30%", y: "30%", s: 10, d: 3.1, c: "#B9A5D0" },
  { x: "80%", y: "40%", s: 10, d: 0.3, c: "#B9A5D0" },
];

/** Soft decorative layer: gently twinkling stars. Purely decorative (aria-hidden). */
export function FloatingStars({ density = 8 }: { density?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {STARS.slice(0, density).map((st, i) => (
        <span
          key={i}
          className="absolute animate-twinkle"
          style={{ left: st.x, top: st.y, animationDelay: `${st.d}s`, animationDuration: `${4 + (i % 3)}s` }}
        >
          <Sparkle size={st.s} color={st.c} />
        </span>
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag className="text-[2.1rem] sm:text-5xl">{title}</Tag>
      {children && <p className="mt-4 text-base text-ink-soft sm:text-lg">{children}</p>}
    </div>
  );
}

/** Subtle reveal-on-scroll wrapper. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </Tag>
  );
}

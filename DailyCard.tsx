import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, PenLine, Sparkles } from "lucide-react";
import { TarotCard } from "@/components/art/CardArt";
import { DAILY_PROMPTS, getDailyCard, todayKey } from "@/lib/daily";
import { KEYS, load, save } from "@/lib/storage";
import { useApp } from "@/state/app";

export function useDailyCard() {
  const key = todayKey();
  const card = getDailyCard(key);
  const [revealed, setRevealed] = useState(() => load<{ date: string; revealed: boolean }>(KEYS.daily, { date: "", revealed: false }).date === key);
  const reveal = () => {
    save(KEYS.daily, { date: key, revealed: true });
    setRevealed(true);
  };
  return { card, revealed, reveal, key };
}

export function DailyCardPanel({ showReflect = false }: { showReflect?: boolean }) {
  const { card, revealed, reveal, key } = useDailyCard();
  const { openCard } = useApp();
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  return (
    <div>
      <div className="grid items-center gap-8 md:grid-cols-[260px_1fr] md:gap-14">
        <div className="mx-auto w-[210px] md:w-full">
          <motion.div
            animate={revealed ? { y: 0 } : { y: [0, -8, 0] }}
            transition={revealed ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <TarotCard card={card} faceUp={revealed} />
          </motion.div>
        </div>

        <div className="text-center md:text-left" aria-live="polite">
          <p className="eyebrow">{dateLabel}</p>
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div key="hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="mt-3 font-display text-3xl text-ink sm:text-4xl">Your card is waiting, face down.</p>
                <p className="mt-3 text-ink-soft">
                  Take a slow breath, think of the day ahead, and when you feel ready, turn it over. Today's card stays the same all day.
                </p>
                <button type="button" onClick={reveal} className="btn btn-primary mt-6">
                  <Sparkles size={17} /> Reveal My Daily Card
                </button>
              </motion.div>
            ) : (
              <motion.div key="shown" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
                <h3 className="mt-2 text-4xl sm:text-5xl">{card.name}</h3>
                <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start" aria-label="Keywords">
                  {card.keywords.map((k) => (
                    <span key={k} className="chip">{k}</span>
                  ))}
                </div>
                <p className="mt-4 text-[1.02rem] leading-relaxed">{card.upright}</p>
                <div className="mt-5 rounded-2xl bg-lav-100/80 p-4 text-left">
                  <p className="eyebrow">Today's reflection question</p>
                  <p className="mt-1 font-display text-xl italic text-ink sm:text-2xl">{card.reflection}</p>
                </div>
                <button type="button" onClick={() => openCard(card.id)} className="mt-5 text-sm font-medium text-lav-500 underline underline-offset-4 hover:text-ink">
                  Read the full card meaning
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {showReflect && revealed && <ReflectOnThis dateKey={key} action={card.action} name={card.name} />}
    </div>
  );
}

function ReflectOnThis({ dateKey, action, name }: { dateKey: string; action: string; name: string }) {
  const [notes, setNotes] = useState(() => load<Record<string, string>>(KEYS.dailyNotes, {})[dateKey] ?? "");
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      const all = load<Record<string, string>>(KEYS.dailyNotes, {});
      if ((all[dateKey] ?? "") === notes) return;
      all[dateKey] = notes;
      save(KEYS.dailyNotes, all);
      setSavedFlash(true);
      window.setTimeout(() => setSavedFlash(false), 1600);
    }, 600);
    return () => window.clearTimeout(t);
  }, [notes, dateKey]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className="card-surface mt-12 p-6 sm:p-10"
      aria-labelledby="reflect-heading"
    >
      <h2 id="reflect-heading" className="text-3xl sm:text-4xl">Reflect on This</h2>
      <p className="mt-2 text-ink-soft">
        An invitation for today: you might {action}. There is no right answer, only what feels true for you.
      </p>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {DAILY_PROMPTS.map((p) => (
          <li key={p} className="rounded-2xl bg-lav-100/70 p-4 text-sm leading-relaxed text-ink">{p}</li>
        ))}
      </ul>
      <div className="mt-6">
        <label htmlFor="daily-notes" className="mb-1.5 flex items-center gap-2 font-medium">
          <PenLine size={17} className="text-lav-500" /> My notes on {name}
        </label>
        <textarea
          id="daily-notes"
          rows={5}
          className="field resize-y"
          placeholder="Write whatever comes to mind…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-soft" aria-live="polite">
          {savedFlash ? <><Check size={13} className="text-lav-500" /> Saved on this device</> : "Notes are saved automatically in this browser only."}
        </p>
      </div>
    </motion.section>
  );
}

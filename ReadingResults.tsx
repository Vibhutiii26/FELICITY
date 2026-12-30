import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookmarkPlus, Download, Eye, Layers, Lightbulb, RotateCcw } from "lucide-react";
import { TarotCard } from "@/components/art/CardArt";
import { FloatingStars, Sparkle } from "@/components/ui/Decor";
import { CATEGORY_BY_ID } from "@/data/deck";
import { buildBigPicture, buildPositionReadings, readingToText } from "@/lib/interpret";
import { download } from "@/lib/storage";
import { useApp } from "@/state/app";
import { useReading } from "@/state/reading";

export function ReadingResults() {
  const { state, newReading, saveCurrent, saved } = useReading();
  const { openCard, toast } = useApp();
  const [flipped, setFlipped] = useState(false);

  const category = CATEGORY_BY_ID[state.category];
  const readings = useMemo(() => buildPositionReadings(state.draws, state.category), [state.draws, state.category]);
  const big = useMemo(() => buildBigPicture(state.draws, state.category, state.question), [state.draws, state.category, state.question]);
  const ids = readings.map((r) => r.card.id);
  const isSaved = saved.some((r) => r.createdAt === state.createdAt);

  useEffect(() => {
    const t = window.setTimeout(() => setFlipped(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  const jump = (i: number) =>
    document.getElementById(`position-${i + 1}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const onSave = () => {
    saveCurrent();
    toast(
      isSaved
        ? "This reading is already saved on this device."
        : "Saved on this device. Cloud reading history will arrive with accounts. For now it lives in this browser only.",
    );
  };

  const onDownload = () => {
    const txt = readingToText(state.draws, state.category, state.question, state.createdAt ?? new Date().toISOString());
    download("felicity-six-card-reading.txt", txt);
    toast("Your reading has been downloaded as a text file.");
  };

  const onNew = () => {
    newReading();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <section className="relative overflow-hidden">
        <FloatingStars density={6} />
        <div className="relative mx-auto max-w-4xl px-4 pb-6 pt-12 text-center sm:px-6 sm:pt-14">
          <p className="eyebrow mb-3">{category.name}</p>
          <h1 className="text-[2.3rem] sm:text-6xl">Your six-card reading</h1>
          {state.question.trim() && (
            <p className="mx-auto mt-4 max-w-xl font-display text-xl italic text-ink-soft">“{state.question.trim()}”</p>
          )}
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink-soft">
            Read each card as a mirror for reflection rather than a prediction. Tap any card to jump to its interpretation.
          </p>
        </div>
      </section>

      {/* Spread */}
      <section aria-label="Your six cards" className="mx-auto max-w-4xl px-3 sm:px-6">
        <ol className="grid grid-cols-3 gap-x-3 gap-y-7 sm:gap-x-8">
          {readings.map((r, i) => (
            <li key={r.card.id} className="text-center">
              <button type="button" onClick={() => jump(i)} className="group block w-full" aria-label={`${r.position.title}: ${r.card.name}${r.reversed ? " (reversed)" : ""}. Jump to interpretation`}>
                <p className="mb-2 text-[0.62rem] font-semibold uppercase leading-tight tracking-[0.12em] text-gold-deep sm:text-xs sm:tracking-[0.16em]">
                  <span className="mr-1 font-display text-base font-bold normal-case tracking-normal">{i + 1}</span>
                  {r.position.title}
                </p>
                <div className="mx-auto w-full max-w-[190px] transition duration-300 group-hover:-translate-y-1.5">
                  <TarotCard card={r.card} faceUp={flipped} reversed={r.reversed} delay={i * 0.28} />
                </div>
                <p className="mt-3 font-display text-base font-semibold leading-tight sm:text-xl">{r.card.name}</p>
                {r.reversed && <p className="text-xs text-ink-soft">(reversed)</p>}
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Individual interpretations */}
      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6" aria-labelledby="meanings-heading">
        <div className="text-center">
          <h2 id="meanings-heading" className="text-3xl sm:text-5xl">What each card brings</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">
            Each interpretation is shaped by the card, its position and your chosen focus: {category.name.toLowerCase()}.
          </p>
        </div>
        <div className="mt-10 space-y-6">
          {readings.map((r, i) => (
            <motion.article
              key={r.card.id}
              id={`position-${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="card-surface scroll-mt-24 p-5 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-[170px_1fr] sm:gap-8">
                <div className="mx-auto w-[150px] sm:w-full">
                  <TarotCard card={r.card} faceUp reversed={r.reversed} />
                </div>
                <div>
                  <p className="eyebrow">Card {i + 1} · {r.position.title}</p>
                  <h3 className="mt-1 text-3xl sm:text-4xl">
                    {r.card.name} {r.reversed && <span className="text-xl italic text-ink-soft">(reversed)</span>}
                  </h3>
                  <p className="mt-1 text-sm italic text-ink-soft">{r.position.question}</p>
                  <div className="mt-3 flex flex-wrap gap-2" aria-label="Keywords">
                    {r.card.keywords.map((k) => (
                      <span key={k} className="chip">{k}</span>
                    ))}
                  </div>
                  <p className="mt-4 leading-relaxed">{r.meaning}</p>
                  <p className="mt-3 leading-relaxed text-ink-soft">{r.lens}</p>
                  <p className="mt-3 leading-relaxed text-ink-soft">{r.note}</p>
                  <div className="mt-4 rounded-2xl bg-lav-100/70 p-4">
                    <p className="eyebrow flex items-center gap-1.5"><Lightbulb size={13} /> Reflect</p>
                    <p className="mt-1 font-display text-xl italic">{r.prompt}</p>
                  </div>
                  <button type="button" onClick={() => openCard(r.card.id, ids)} className="mt-4 text-sm font-medium text-lav-500 underline underline-offset-4 hover:text-ink">
                    Read the full meaning of {r.card.name}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Bigger picture */}
      <section className="relative mx-auto mt-20 max-w-4xl px-4 sm:px-6" aria-labelledby="bigger-heading">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-lav-100 via-white to-lav-200/70 p-6 shadow-soft sm:p-12">
          <FloatingStars density={5} />
          <div className="relative">
            <p className="eyebrow mb-3 text-center">{big.title}</p>
            <h2 id="bigger-heading" className="text-center text-4xl sm:text-6xl">The Bigger Picture</h2>
            <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Themes in this reading">
              {big.themes.map((t) => (
                <span key={t} className="chip !bg-white !text-ink-soft">{t}</span>
              ))}
            </div>
            <div className="mt-8 space-y-6">
              {big.paragraphs.map((p) => (
                <div key={p.heading}>
                  <h3 className="text-2xl">{p.heading}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-gold/70 bg-white/80 p-5 sm:p-6">
              <p className="eyebrow flex items-center gap-2"><Sparkle size={12} /> Your reflective message</p>
              <p className="mt-2 font-display text-[1.35rem] leading-snug text-ink sm:text-2xl">{big.message}</p>
            </div>
            <div className="mt-8">
              <h3 className="text-2xl">Questions to journal on</h3>
              <ul className="mt-3 space-y-2.5">
                {big.prompts.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-soft">
                    <Sparkle size={14} className="mt-1.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="mx-auto mt-10 max-w-4xl px-4 sm:px-6" aria-label="Reading actions">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button type="button" className="btn btn-primary" onClick={onSave}>
            <BookmarkPlus size={18} /> {isSaved ? "Saved on this device" : "Save This Reading"}
          </button>
          <button type="button" className="btn btn-gold" onClick={onNew}>
            <RotateCcw size={18} /> Start a New Reading
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => openCard(ids[0], ids)}>
            <Layers size={18} /> Explore These Cards
          </button>
          <button type="button" className="btn btn-ghost" onClick={onDownload}>
            <Download size={18} /> Download Reading
          </button>
        </div>
        <p className="mt-4 flex items-start gap-2 text-center text-xs text-ink-soft sm:justify-center">
          <Eye size={14} className="mt-0.5 shrink-0" />
          <span>
            Saving keeps this reading in your browser only (account-based history isn't connected yet). Downloads are a plain text file.
            Tarot is for entertainment and personal reflection; your choices shape your journey.
          </span>
        </p>
      </section>
    </div>
  );
}

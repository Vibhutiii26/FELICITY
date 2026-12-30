import { Link } from "react-router-dom";
import { Modal } from "@/components/ui/Modal";
import { CardFace } from "@/components/art/CardArt";
import { CARD_BY_ID, SUIT_INFO, cardLabel } from "@/data/deck";
import { useApp } from "@/state/app";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="text-2xl text-ink">{title}</h3>
      <p className="mt-1 text-[0.98rem] leading-relaxed text-ink-soft">{children}</p>
    </section>
  );
}

/** Large, detailed view of any card in the deck. */
export function CardDetailModal() {
  const { cardView, closeCard, openCard } = useApp();
  const card = cardView ? CARD_BY_ID[cardView.id] : null;
  const siblings = cardView?.siblings;

  return (
    <Modal open={!!card} onClose={closeCard} title={card?.name ?? "Tarot card"} maxWidth="max-w-4xl">
      {card && (
        <div>
          <p className="mt-1 text-sm font-medium text-gold-deep">
            {cardLabel(card)}
            {card.suit && ` · ${SUIT_INFO[card.suit].element}`}
          </p>

          {siblings && siblings.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Cards in your reading">
              {siblings.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => openCard(id, siblings)}
                  aria-pressed={id === card.id}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    id === card.id ? "bg-lav-500 text-white" : "bg-lav-100 text-ink-soft hover:bg-lav-200"
                  }`}
                >
                  {CARD_BY_ID[id].name}
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 grid gap-8 md:grid-cols-[250px_1fr]">
            <div className="mx-auto w-full max-w-[220px] md:max-w-none">
              <div
                className="overflow-hidden shadow-[0_20px_40px_-18px_rgba(110,90,140,0.6)]"
                style={{ aspectRatio: "200 / 340", borderRadius: "7% / 4.1%" }}
              >
                <CardFace card={card} />
              </div>
            </div>
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2" aria-label="Keywords">
                {card.keywords.map((k) => (
                  <span key={k} className="chip">
                    {k}
                  </span>
                ))}
              </div>
              <Block title="Upright meaning">{card.upright}</Block>
              <Block title="Reversed meaning">{card.reversed}</Block>
              <Block title="Symbolism">{card.symbolism}</Block>
              <Block title="General interpretation">{card.detailed}</Block>
              <div className="rounded-2xl bg-lav-100/70 p-4">
                <p className="eyebrow">Reflection question</p>
                <p className="mt-1 font-display text-xl italic text-ink">{card.reflection}</p>
              </div>
              <Link to="/reading" onClick={closeCard} className="btn btn-primary btn-sm">
                Draw a six-card reading
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

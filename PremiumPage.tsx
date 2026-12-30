import { Link } from "react-router-dom";
import { Check, Crown, Minus, Sparkles } from "lucide-react";
import { FloatingStars } from "@/components/ui/Decor";
import { useSeo } from "@/lib/seo";
import { useApp } from "@/state/app";

const ROWS: [string, boolean, boolean][] = [
  ["Six-card reading", true, true],
  ["Daily card", true, true],
  ["Basic card meanings", true, true],
  ["Tarot library access", true, true],
  ["Beginner learning resources", true, true],
  ["Additional reading spreads", false, true],
  ["Detailed interpretations", false, true],
  ["Personal reading journal", false, true],
  ["Saved reading history", false, true],
  ["Additional reflection prompts", false, true],
  ["Custom themes and reading layouts", false, true],
];

export default function PremiumPage() {
  useSeo(
    "FELICITY Premium Preview | Saved Readings, Journal & More",
    "A preview of FELICITY Premium: additional spreads, detailed interpretations, a personal tarot journal and saved reading history. Premium is not yet available to purchase.",
    "premium",
  );
  const { toast } = useApp();
  const notYet = () => toast("Premium isn't available yet. Payments aren't connected, so nothing has been charged or stored.");

  return (
    <div className="page-bg relative overflow-hidden pb-10">
      <FloatingStars density={6} />
      <div className="relative mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3 inline-flex items-center gap-2"><Crown size={14} /> Premium · Preview</p>
          <h1 className="text-[2.4rem] sm:text-6xl">Make your tarot journey a little more personal.</h1>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Everything you love about FELICITY stays free. Premium is planned for people who'd like to go deeper and keep their readings together.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-gold/70 bg-white/80 p-4 text-center text-sm text-ink-soft" role="note">
          <strong className="text-ink">This is a preview.</strong> Premium can't be purchased yet and no payment system is connected. Pricing below is a placeholder.
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card-surface flex flex-col p-7 sm:p-9">
            <h2 className="text-3xl">Free</h2>
            <p className="mt-1 font-display text-4xl text-ink">£0 <span className="text-base font-sans text-ink-soft">always</span></p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {ROWS.filter((r) => r[1]).map(([t]) => (
                <li key={t} className="flex gap-3 text-ink-soft"><Check size={18} className="mt-0.5 shrink-0 text-lav-500" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
            <Link to="/reading" className="btn btn-ghost mt-7">Start a free reading</Link>
          </div>
          <div className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-gold bg-gradient-to-br from-white to-lav-100 p-7 shadow-soft sm:p-9">
            <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-xs font-semibold">Coming soon</span>
            <h2 className="text-3xl">Premium</h2>
            <p className="mt-1 font-display text-4xl text-ink">Pricing <span className="text-base font-sans text-ink-soft">to be announced</span></p>
            <ul className="mt-5 flex-1 space-y-2.5">
              <li className="flex gap-3 font-medium"><Sparkles size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" /> Everything in Free, plus:</li>
              {ROWS.filter((r) => !r[1]).map(([t]) => (
                <li key={t} className="flex gap-3 text-ink-soft"><Check size={18} className="mt-0.5 shrink-0 text-lav-500" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
            <button type="button" onClick={notYet} className="btn btn-primary mt-7">Premium: coming soon</button>
          </div>
        </div>

        <div className="mt-14 overflow-x-auto rounded-3xl bg-white/80 shadow-soft">
          <table className="w-full min-w-[460px] text-left">
            <caption className="sr-only">Comparison of Free and Premium features</caption>
            <thead>
              <tr className="border-b border-lav-100 text-sm">
                <th scope="col" className="p-4 font-display text-xl">Feature</th>
                <th scope="col" className="p-4 text-center font-display text-xl">Free</th>
                <th scope="col" className="p-4 text-center font-display text-xl">Premium</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([t, free, prem]) => (
                <tr key={t} className="border-b border-lav-100/70 last:border-0">
                  <th scope="row" className="p-4 text-[0.95rem] font-normal">{t}</th>
                  <td className="p-4 text-center">{free ? <Check size={18} className="mx-auto text-lav-500" aria-label="Included" /> : <Minus size={18} className="mx-auto text-lav-300" aria-label="Not included" />}</td>
                  <td className="p-4 text-center">{prem ? <Check size={18} className="mx-auto text-lav-500" aria-label="Included" /> : <Minus size={18} className="mx-auto text-lav-300" aria-label="Not included" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

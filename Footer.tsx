import { Link } from "react-router-dom";
import { Logo, Sparkle } from "@/components/ui/Decor";
import { useApp } from "@/state/app";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/reading", label: "Tarot Reading" },
  { to: "/library", label: "Card Library" },
  { to: "/daily", label: "Daily Card" },
  { to: "/learn", label: "Learn Tarot" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
];

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
    </svg>
  );
}

function PinterestIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.82-.17-2.08.04-2.98l1.2-5.08s-.3-.61-.3-1.51c0-1.41.82-2.47 1.84-2.47.87 0 1.29.65 1.29 1.43 0 .87-.55 2.17-.84 3.38-.24 1.01.5 1.84 1.5 1.84 1.8 0 3.18-1.9 3.18-4.64 0-2.43-1.74-4.12-4.24-4.12-2.89 0-4.59 2.17-4.59 4.41 0 .87.34 1.81.76 2.32a.3.3 0 0 1 .07.29l-.28 1.15c-.04.18-.15.22-.34.13-1.27-.59-2.06-2.44-2.06-3.94 0-3.2 2.33-6.15 6.71-6.15 3.52 0 6.26 2.51 6.26 5.87 0 3.5-2.2 6.32-5.26 6.32-1.03 0-2-.54-2.33-1.17l-.63 2.4c-.23.88-.85 1.98-1.27 2.65A10 10 0 1 0 12 2z" />
    </svg>
  );
}

export function Footer() {
  const { toast } = useApp();
  const soon = (name: string) => () => toast(`Our ${name} page is still being set up. Check back soon!`);
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-b from-lav-100/70 to-lav-200/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Link to="/" aria-label="FELICITY home">
              <Logo />
            </Link>
            <p className="mt-4 font-display text-xl italic text-ink-soft">A little clarity, written in the stars.</p>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={soon("Instagram")} aria-label="Instagram (coming soon)" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-lav-500 transition hover:bg-white hover:text-ink">
                <InstagramIcon />
              </button>
              <button type="button" onClick={soon("Pinterest")} aria-label="Pinterest (coming soon)" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-lav-500 transition hover:bg-white hover:text-ink">
                <PinterestIcon />
              </button>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
              {LINKS.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="inline-block py-1 text-[0.95rem] text-ink-soft transition hover:text-ink hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex items-start gap-3 border-t border-lav-300/50 pt-6 text-sm text-ink-soft">
          <Sparkle size={14} className="mt-1 shrink-0" />
          <p>
            Tarot readings are intended for entertainment and personal reflection. Your choices and actions shape your journey.
            <span className="mt-1 block opacity-80">© {new Date().getFullYear()} FELICITY. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

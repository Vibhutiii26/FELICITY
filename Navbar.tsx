import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, UserRound, X } from "lucide-react";
import { Logo } from "@/components/ui/Decor";
import { useApp } from "@/state/app";

export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/reading", label: "Tarot Reading" },
  { to: "/library", label: "Card Library" },
  { to: "/daily", label: "Daily Card" },
  { to: "/learn", label: "Learn Tarot" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const { openModal, mobileMenu, setMobileMenu } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileMenu(false), [pathname, setMobileMenu]);

  useEffect(() => {
    if (!mobileMenu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileMenu(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileMenu, setMobileMenu]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-full px-3 py-2 text-[0.92rem] font-medium transition-colors ${
      isActive ? "bg-lav-100 text-ink" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenu ? "bg-bg/90 shadow-[0_6px_24px_-16px_rgba(141,122,158,0.6)] backdrop-blur-md" : "bg-bg/60 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="FELICITY home" className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => openModal("signin")}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.92rem] font-medium text-ink-soft transition hover:text-ink"
          >
            <UserRound size={16} /> Sign In
          </button>
          <Link to="/reading" className="btn btn-primary btn-sm">
            <Sparkles size={15} /> Start Reading
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink shadow-sm lg:hidden"
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
          aria-controls="mobile-menu"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-lav-100 lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 text-base font-medium ${isActive ? "bg-lav-100 text-ink" : "text-ink-soft"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-ghost" onClick={() => { setMobileMenu(false); openModal("signin"); }}>
                  <UserRound size={16} /> Sign In
                </button>
                <Link to="/reading" className="btn btn-primary">
                  <Sparkles size={15} /> Start Reading
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

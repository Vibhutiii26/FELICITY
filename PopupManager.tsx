import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Modal } from "@/components/ui/Modal";
import { Sparkle, Moon } from "@/components/ui/Decor";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JournalPopup } from "@/components/JournalPopup";
import { CardDetailModal } from "@/components/CardDetailModal";
import { KEYS, load, save } from "@/lib/storage";
import { useApp } from "@/state/app";

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** Hosts all dialogs and decides when the gentle, dismissible popups may appear. */
export function PopupManager() {
  const { modal, openModal, closeModal, cardView } = useApp();
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);
  const busyRef = useRef(false);
  pathRef.current = pathname;
  busyRef.current = !!modal || !!cardView;

  // Welcome popup: once per visitor, after a short delay, never during a reading.
  useEffect(() => {
    if (load<boolean>(KEYS.welcomeSeen, false)) return;
    const t = window.setTimeout(() => {
      if (pathRef.current === "/reading" || busyRef.current) return;
      save(KEYS.welcomeSeen, true);
      openModal("welcome");
    }, 4500);
    return () => window.clearTimeout(t);
  }, [openModal]);

  // Newsletter popup: occasional (at most once a week), later in the visit, never during a reading.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (!load<boolean>(KEYS.welcomeSeen, false)) return;
      if (load<boolean>(KEYS.subscribed, false)) return;
      const last = load<number>(KEYS.newsletterShown, 0);
      if (Date.now() - last < WEEK) return;
      if (pathRef.current === "/reading" || busyRef.current) return;
      save(KEYS.newsletterShown, Date.now());
      openModal("newsletter");
    }, 50000);
    return () => window.clearTimeout(t);
  }, [openModal]);

  return (
    <>
      <Modal open={modal === "welcome"} onClose={closeModal} title="Welcome to your little corner of the universe." maxWidth="max-w-lg">
        <div className="relative mt-3 text-center">
          <Moon className="mx-auto mb-3" size={44} />
          <p className="text-ink-soft">
            Take a breath. Here you can draw a six-card reading, meet the full 78-card deck, and pause with a daily card. All at your own pace.
          </p>
          <Link to="/reading" onClick={closeModal} className="btn btn-primary mt-6 w-full sm:w-auto">
            <Sparkle size={14} color="#fff" /> Explore FELICITY
          </Link>
        </div>
      </Modal>

      <Modal open={modal === "newsletter"} onClose={closeModal} title="A little magic in your inbox." maxWidth="max-w-lg">
        <p className="mt-2 mb-5 text-ink-soft">Tarot tips, reflection prompts and little reminders to slow down.</p>
        <NewsletterForm idPrefix="nl-popup" />
        <button type="button" onClick={closeModal} className="mt-4 text-sm text-ink-soft underline underline-offset-4">
          Maybe later
        </button>
      </Modal>

      <Modal open={modal === "signin"} onClose={closeModal} title="Accounts are on the way." maxWidth="max-w-md">
        <p className="mt-3 text-ink-soft">
          Sign in isn't connected yet. When accounts arrive, they'll bring saved reading history and a personal tarot journal. For now, everything on FELICITY works without an account, and your reading is kept on this device.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={closeModal} className="btn btn-primary flex-1">Continue as guest</button>
          <Link to="/premium" onClick={closeModal} className="btn btn-ghost flex-1">See the Premium preview</Link>
        </div>
      </Modal>

      <JournalPopup />
      <CardDetailModal />
    </>
  );
}

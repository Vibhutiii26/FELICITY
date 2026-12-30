import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type ModalName = "journal" | "signin" | "welcome" | "newsletter" | null;

interface CardView {
  id: string;
  siblings?: string[];
}

interface AppCtx {
  modal: ModalName;
  openModal: (m: Exclude<ModalName, null>) => void;
  closeModal: () => void;
  cardView: CardView | null;
  openCard: (id: string, siblings?: string[]) => void;
  closeCard: () => void;
  toast: (message: string) => void;
  toastMessage: string | null;
  mobileMenu: boolean;
  setMobileMenu: (v: boolean) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalName>(null);
  const [cardView, setCardView] = useState<CardView | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastMessage(null), 4500);
  }, []);

  const value = useMemo<AppCtx>(
    () => ({
      modal,
      openModal: (m) => setModal(m),
      closeModal: () => setModal(null),
      cardView,
      openCard: (id, siblings) => setCardView({ id, siblings }),
      closeCard: () => setCardView(null),
      toast,
      toastMessage,
      mobileMenu,
      setMobileMenu,
    }),
    [modal, cardView, toast, toastMessage, mobileMenu],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}

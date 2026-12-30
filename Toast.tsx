import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useApp } from "@/state/app";

export function Toast() {
  const { toastMessage } = useApp();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[90] flex justify-center px-4" aria-live="polite" role="status">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border border-lav-200 bg-white px-4 py-3 text-sm text-ink shadow-xl"
          >
            <Sparkles size={18} className="mt-0.5 shrink-0 text-gold-deep" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

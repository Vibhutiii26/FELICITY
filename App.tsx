import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PopupManager } from "@/components/PopupManager";
import { Toast } from "@/components/ui/Toast";
import { AppProvider } from "@/state/app";
import { ReadingProvider } from "@/state/reading";
import HomePage from "@/pages/HomePage";
import ReadingPage from "@/pages/ReadingPage";
import LibraryPage from "@/pages/LibraryPage";
import DailyPage from "@/pages/DailyPage";
import LearnPage from "@/pages/LearnPage";
import PremiumPage from "@/pages/PremiumPage";
import AboutPage from "@/pages/AboutPage";
import { ContactPage, NotFoundPage, PrivacyPage, TermsPage } from "@/pages/InfoPages";

function ScrollManager() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    // Lessons deep-link with ?topic=…, and handle their own scroll.
    if (pathname === "/learn" && search.includes("topic=")) return;
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, search]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main" tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="min-h-[70vh] outline-none"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/reading" element={<ReadingPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppProvider>
          <ReadingProvider>
            <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
              Skip to content
            </a>
            <ScrollManager />
            <Navbar />
            <AnimatedRoutes />
            <Footer />
            <PopupManager />
            <Toast />
          </ReadingProvider>
        </AppProvider>
      </HashRouter>
    </MotionConfig>
  );
}

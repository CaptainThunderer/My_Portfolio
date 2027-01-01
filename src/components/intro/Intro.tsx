"use client";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { FastForward } from "lucide-react";

const STORAGE_KEY = "earth616-intro";
const noop = () => () => {};

const shouldPlay = () => {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  } catch {
    return false;
  }
};

/**
 * Cinematic Spider-Verse welcome sequence:
 * 1. Dark atmospheric canvas with red/cyan rim lighting & fine SVG web lines
 * 2. WELCOME TO MY WORLD.
 * 3. EARTH-616 (subtle chromatic glitch)
 * 4. "Every developer has a universe. This is mine." + SAI PHANEENDHRA GADDAM
 * No fake loading bars or fabricated percentages.
 */
export function Intro() {
  const eligible = useSyncExternalStore(noop, shouldPlay, () => false);
  const [done, setDone] = useState(false);
  const [beat, setBeat] = useState(0);
  const show = eligible && !done;

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    document.documentElement.dataset.intro = "done";
    setDone(true);
  }, []);

  useEffect(() => {
    if (!eligible) {
      document.documentElement.dataset.intro = "done";
      return;
    }
    if (!show) return;

    const t1 = window.setTimeout(() => setBeat(1), 420);
    const t2 = window.setTimeout(() => setBeat(2), 1050);
    const t3 = window.setTimeout(() => setBeat(3), 1750);
    const t4 = window.setTimeout(finish, 3100);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener("keydown", onKey);
    };
  }, [eligible, show, finish]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {show && (
          <motion.div
            role="dialog"
            aria-label="Welcome to EARTH-616"
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.94 }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#0c0d12] px-6 text-center text-[#f3f1eb]"
            style={{ visibility: "visible" }}
          >
            {/* Atmospheric red & cyan lighting */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 22% 30%, rgba(229,43,67,0.28), transparent 46%), radial-gradient(circle at 78% 72%, rgba(22,118,210,0.26), transparent 48%)",
              }}
            />

            {/* Floating halftone dot layer */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(22,118,210,0.42) 1.2px, transparent 1.6px)",
                backgroundSize: "18px 18px",
              }}
            />

            {/* Fine animated Spider-Verse web lines */}
            <svg
              aria-hidden
              viewBox="0 0 1200 700"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              fill="none"
            >
              <motion.path
                d="M600 350 L0 60 M600 350 L1200 90 M600 350 L120 680 M600 350 L1080 650 M600 350 L600 0 M600 350 L600 700"
                stroke="#1676D2"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
              <motion.circle
                cx="600"
                cy="350"
                r="175"
                stroke="#E52B43"
                strokeWidth="1.1"
                strokeDasharray="6 6"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.55 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
              <motion.circle
                cx="600"
                cy="350"
                r="290"
                stroke="#1676D2"
                strokeWidth="0.9"
                strokeDasharray="4 8"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.45 }}
                transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
              />
            </svg>

            {/* Soft vignette framing */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, transparent 28%, rgba(12,13,18,0.88) 85%)",
              }}
            />

            {/* Main Welcome Sequence */}
            <div className="relative z-10 flex max-w-4xl flex-col items-center gap-4">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl tracking-wider text-[#f3f1eb] sm:text-6xl md:text-7xl"
                style={{ textShadow: "3px 0 #E52B43, -3px 0 #1676D2" }}
              >
                WELCOME TO MY WORLD.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={beat >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="border-2 border-[#E52B43] bg-[#E52B43]/15 px-5 py-1.5"
                style={{ boxShadow: "4px 4px 0 #1676D2" }}
              >
                <span className="font-display text-3xl tracking-[0.14em] text-white sm:text-4xl">
                  EARTH-616
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={beat >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.4 }}
                className="font-heading mt-1 max-w-xl text-sm font-medium italic text-[#c9ccd6] sm:text-base"
              >
                &ldquo;Every developer has a universe. This is mine.&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={beat >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.38 }}
                className="font-heading mt-2 text-xs font-bold uppercase tracking-[0.3em] text-[#f3f1eb] sm:text-sm"
              >
                Sai Phaneendhra Gaddam
              </motion.p>
            </div>

            <button
              type="button"
              onClick={finish}
              autoFocus
              className="fixed bottom-8 right-8 z-20 inline-flex items-center gap-2 border-2 border-white/30 bg-[#14161f]/85 px-4 py-2 font-heading text-xs font-bold uppercase tracking-widest text-[#f3f1eb] backdrop-blur-sm transition-colors hover:border-[#E52B43] hover:bg-[#E52B43]"
            >
              <span>Skip Intro</span>
              <FastForward size={14} aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

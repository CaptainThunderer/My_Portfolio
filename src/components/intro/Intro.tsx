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

const STAGES = [
  { code: "INIT // DEV-VERSE", line: "Synchronizing developer node..." },
  { code: "EARTH-616 // SIGNAL LOCKED", line: "AI Systems · Developer Tooling · Backend Engineering" },
  { code: "PROFILE READY", line: "Sai Phaneendhra Gaddam" },
];

export function Intro() {
  const eligible = useSyncExternalStore(noop, shouldPlay, () => false);
  const [done, setDone] = useState(false);
  const [stage, setStage] = useState(0);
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

    const t1 = window.setTimeout(() => setStage(1), 750);
    const t2 = window.setTimeout(() => setStage(2), 1550);
    const t3 = window.setTimeout(finish, 2400);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener("keydown", onKey);
    };
  }, [eligible, show, finish]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {show && (
          <motion.div
            role="dialog"
            aria-label="EARTH-616 introduction"
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.92 }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-(--bg) px-6 text-center"
            style={{ visibility: "visible" }}
          >
            <div aria-hidden className="halftone pointer-events-none absolute inset-0 opacity-60" />
            <div aria-hidden className="action-lines pointer-events-none absolute inset-0 opacity-70" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, transparent 20%, var(--bg) 78%)",
              }}
            />

            <div className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
              <motion.span
                key={`badge-${stage}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="comic-label"
              >
                {STAGES[stage].code}
              </motion.span>

              <motion.h1
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="glitch-text font-display text-7xl tracking-wider text-(--fg) sm:text-8xl md:text-9xl"
              >
                EARTH-616
              </motion.h1>

              <motion.p
                key={`line-${stage}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="font-heading text-base font-medium text-(--fg-muted) sm:text-lg"
              >
                {STAGES[stage].line}
              </motion.p>

              <div className="mt-2 flex items-center gap-2" aria-hidden>
                {STAGES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 transition-all duration-300 ${
                      i <= stage
                        ? "w-8 bg-(--accent)"
                        : "w-3 bg-(--border)"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={finish}
              autoFocus
              className="btn btn-ghost absolute bottom-8 right-8 z-20 text-xs sm:text-sm"
            >
              Skip Intro <FastForward size={15} aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

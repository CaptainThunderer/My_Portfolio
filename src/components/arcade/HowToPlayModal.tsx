"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointerClick, Play, Smartphone, Volume2, X } from "lucide-react";

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
  onStartMission: () => void;
}

function KeyCap({ children }: { children: string }) {
  return (
    <kbd className="inline-flex min-w-7 items-center justify-center border-2 border-(--border-strong) bg-(--bg) px-1.5 py-0.5 font-mono text-[11px] font-bold text-(--fg) shadow-[2px_2px_0_var(--accent-2)]">
      {children}
    </kbd>
  );
}

/**
 * Compact pixel-art superhero badge (inline SVG matching game palette).
 */
function PixelHeroIcon() {
  return (
    <svg width="44" height="48" viewBox="0 0 11 12" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="0" width="7" height="5" fill="#0b0c12" />
      <rect x="3" y="1" width="5" height="3" fill="var(--accent)" />
      <rect x="3" y="0" width="5" height="1" fill="var(--accent)" />
      <rect x="5" y="2" width="2" height="1" fill="#ffffff" />
      <rect x="2" y="5" width="7" height="4" fill="#0b0c12" />
      <rect x="3" y="5" width="5" height="3" fill="var(--accent)" />
      <rect x="2" y="5" width="1" height="3" fill="var(--accent-2)" />
      <rect x="8" y="5" width="1" height="3" fill="var(--accent-2)" />
      <rect x="8" y="3" width="2" height="2" fill="var(--accent)" />
      <rect x="1" y="6" width="1" height="2" fill="var(--accent-2)" />
      <rect x="3" y="9" width="2" height="3" fill="var(--accent-2)" />
      <rect x="6" y="9" width="2" height="3" fill="var(--accent-2)" />
    </svg>
  );
}

export function HowToPlayModal({ open, onClose, onStartMission }: HowToPlayModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="briefing-title"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="comic-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-[3px] border-(--border-strong) bg-(--bg-card) p-5 sm:p-7"
            style={{ boxShadow: "8px 8px 0 var(--accent), -4px -4px 0 var(--accent-2)" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mission briefing"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center border border-(--border) bg-(--bg-elevated) text-(--fg) transition-colors hover:border-(--accent) hover:text-(--accent)"
            >
              <X size={16} aria-hidden />
            </button>

            {/* Header */}
            <div className="flex items-start gap-4 border-b-2 border-(--border) pb-4 pr-8">
              <div className="grid h-14 w-14 shrink-0 place-items-center border-2 border-(--accent) bg-(--bg-elevated)">
                <PixelHeroIcon />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-(--accent-2)">
                  MISSION BRIEFING // EARTH-616
                </p>
                <h2
                  id="briefing-title"
                  className="font-display mt-0.5 text-3xl tracking-wide text-(--fg) sm:text-4xl"
                >
                  HOW TO PLAY — WEB-SLINGER
                </h2>
                <p className="mt-1 text-xs italic text-(--fg-muted) sm:text-sm">
                  &ldquo;Your city needs you, Spider-Man. Learn your moves before entering the streets.&rdquo;
                </p>
              </div>
            </div>

            {/* Control Groups */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {/* Movement */}
              <section className="space-y-2.5 border border-(--border) bg-(--bg-elevated) p-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-(--accent)">
                    Movement
                  </h3>
                  <span className="border border-(--border-strong) bg-(--accent) px-1.5 py-0.5 font-display text-[11px] text-white">
                    DODGE!
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Jump (double-jump ready)</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <KeyCap>Space</KeyCap>
                    <KeyCap>↑</KeyCap>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Horizontal nudge</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <KeyCap>A</KeyCap>
                    <KeyCap>D</KeyCap>
                  </div>
                </div>
              </section>

              {/* Web-Swinging */}
              <section className="space-y-2.5 border border-(--border) bg-(--bg-elevated) p-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-(--accent-2)">
                    Web-Swinging
                  </h3>
                  <span className="border border-(--border-strong) bg-(--accent-2) px-1.5 py-0.5 font-display text-[11px] text-white">
                    SWING!
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Shoot &amp; hold one anchor</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <KeyCap>W</KeyCap>
                    <span className="inline-flex items-center gap-1 border border-(--border) bg-(--bg) px-1.5 py-0.5 font-mono text-[10px] text-(--fg)">
                      <MousePointerClick size={11} aria-hidden /> Hold
                    </span>
                  </div>
                </div>
                <p className="text-[11px] leading-snug text-(--fg-muted)">
                  Release to detach and keep momentum. Press again to shoot a new web.
                </p>
              </section>

              {/* Combat */}
              <section className="space-y-2.5 border border-(--border) bg-(--bg-elevated) p-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-(--accent)">
                    Web Shooters / Combat
                  </h3>
                  <span className="border border-(--border-strong) bg-(--accent) px-1.5 py-0.5 font-display text-[11px] text-white">
                    THWIP!
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Fire web projectile</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <KeyCap>F</KeyCap>
                    <KeyCap>E</KeyCap>
                  </div>
                </div>
                <p className="text-[11px] leading-snug text-(--fg-muted)">
                  Disable Goblin Gliders (+100) or detonate bombs early (+50). Cooldown: 0.25s–0.48s.
                </p>
              </section>

              {/* Game Controls */}
              <section className="space-y-2.5 border border-(--border) bg-(--bg-elevated) p-3.5">
                <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-(--accent-2)">
                  Game Controls
                </h3>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Pause / Resume</span>
                  <KeyCap>P</KeyCap>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Quick Restart</span>
                  <KeyCap>R</KeyCap>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-(--fg-muted)">Toggle Sound</span>
                  <span className="inline-flex items-center gap-1 border border-(--border) bg-(--bg) px-1.5 py-0.5 font-mono text-[10px] text-(--fg)">
                    <Volume2 size={11} aria-hidden /> Top bar
                  </span>
                </div>
              </section>
            </div>

            {/* Mobile Touch Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-(--border) bg-(--bg-elevated) px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-heading font-bold uppercase tracking-wider text-(--fg)">
                <Smartphone size={14} className="text-(--accent-2)" aria-hidden />
                Mobile Controls
              </span>
              <span className="font-mono text-[11px] text-(--fg-muted)">
                Dedicated <strong>Hold Swing</strong> · <strong>Fire Web</strong> · <strong>Jump</strong> buttons
              </span>
            </div>

            {/* Action footer */}
            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="btn btn-ghost text-xs">
                Close
              </button>
              <button
                type="button"
                onClick={onStartMission}
                autoFocus
                className="btn btn-primary px-6 py-2.5 text-sm"
              >
                <Play size={16} aria-hidden />
                <span>Start Mission</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Award,
  Gamepad2,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { HowToPlayModal } from "@/components/arcade/HowToPlayModal";
import { arcadeAudio } from "@/game/audio";
import {
  DIFFICULTIES,
  DIFFICULTY_LIST,
  loadBestScore,
  type DifficultyId,
} from "@/game/config";
import { WebSlingerEngine, type GameSnapshot } from "@/game/engine";

const INITIAL_SNAP: GameSnapshot = {
  phase: "menu",
  difficulty: "medium",
  score: 0,
  distance: 0,
  tokens: 0,
  best: 0,
  isNewBest: false,
  protectorUnlocked: false,
  speed: 320,
};

const BRIEFED_KEY = "earth616-arcade-briefed";

export function WebSlingerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<WebSlingerEngine | null>(null);
  const [snap, setSnap] = useState<GameSnapshot>(INITIAL_SNAP);
  const [muted, setMuted] = useState(false);
  const [showBriefing, setShowBriefing] = useState(false);
  const [bests, setBests] = useState<Record<DifficultyId, number>>({
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const handlePlayClick = () => {
    try {
      if (!localStorage.getItem(BRIEFED_KEY)) {
        setShowBriefing(true);
        return;
      }
    } catch {}
    engineRef.current?.startGame(snap.difficulty);
  };

  const handleStartMission = () => {
    try {
      localStorage.setItem(BRIEFED_KEY, "1");
    } catch {}
    setShowBriefing(false);
    engineRef.current?.startGame(snap.difficulty);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new WebSlingerEngine(canvas, (next) => {
      setSnap(next);
      if (next.phase === "gameover" || next.phase === "menu") {
        setMuted(arcadeAudio.isMuted());
        setBests({
          easy: loadBestScore("easy"),
          medium: loadBestScore("medium"),
          hard: loadBestScore("hard"),
        });
      }
    });
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const toggleSound = () => {
    setMuted(arcadeAudio.toggleMute());
  };

  const activeCfg = DIFFICULTIES[snap.difficulty];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-5 md:py-10">
      {/* Top arcade bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="btn btn-ghost px-3.5 py-2 text-xs">
          <ArrowLeft size={14} aria-hidden />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="comic-label">
            <Gamepad2 size={13} aria-hidden />
            EARTH-616 ARCADE
          </span>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Unmute arcade sound" : "Mute arcade sound"}
            className="btn btn-ghost px-3 py-2 text-xs"
          >
            {muted ? <VolumeX size={15} aria-hidden /> : <Volume2 size={15} aria-hidden />}
            <span className="hidden sm:inline">{muted ? "Sound Off" : "Sound On"}</span>
          </button>
        </div>
      </div>

      {/* Main Arcade Cabinet Frame */}
      <div className="comic-panel relative overflow-hidden bg-(--bg-card)">
        {/* Top Gameplay HUD strip */}
        {snap.phase !== "menu" && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-(--border-strong) bg-(--bg-elevated) px-4 py-2.5 font-mono text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                <span className="text-(--fg-muted)">SCORE:</span>{" "}
                <strong className="text-(--fg)">{snap.score.toLocaleString()}</strong>
              </span>
              <span>
                <span className="text-(--fg-muted)">DIST:</span>{" "}
                <strong className="text-(--fg)">{snap.distance}m</strong>
              </span>
              <span>
                <span className="text-(--fg-muted)">TOKENS:</span>{" "}
                <strong className="text-(--accent-2)">{snap.tokens}</strong>
              </span>
              <span className="hidden sm:inline">
                <span className="text-(--fg-muted)">BEST:</span>{" "}
                <strong className="text-(--accent)">{snap.best.toLocaleString()}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                style={{
                  background: activeCfg.accent,
                  borderColor: "var(--border-strong)",
                }}
              >
                {activeCfg.badgeText}
              </span>
              {snap.phase === "playing" && (
                <button
                  type="button"
                  onClick={() => engineRef.current?.pauseGame()}
                  aria-label="Pause game"
                  className="btn btn-ghost px-2.5 py-1 text-xs"
                >
                  <Pause size={14} aria-hidden />
                  <span className="hidden sm:inline">Pause</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Canvas Viewport */}
        <div
          className="relative h-[440px] w-full select-none overflow-hidden sm:h-[500px]"
          onPointerDown={(e) => {
            if (snap.phase === "playing" && e.pointerType === "mouse" && e.button === 0) {
              engineRef.current?.setSwingHold(true);
            }
          }}
          onPointerUp={() => {
            if (snap.phase === "playing") engineRef.current?.setSwingHold(false);
          }}
          onPointerLeave={() => {
            if (snap.phase === "playing") engineRef.current?.setSwingHold(false);
          }}
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            style={{ imageRendering: "pixelated" }}
            aria-label="WEB-SLINGER: EARTH-616 2D pixel-art arcade game canvas"
          />

          {/* SCREEN 1: MAIN MENU */}
          {snap.phase === "menu" && (
            <div className="absolute inset-0 flex flex-col justify-between overflow-y-auto bg-(--bg)/82 p-5 backdrop-blur-[2px] sm:p-8">
              <div className="text-center">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-(--accent-2)">
                  EARTH-616 ARCADE
                </p>
                <h1 className="glitch-text font-display mt-1 text-5xl tracking-wider text-(--fg) sm:text-7xl">
                  WEB-SLINGER
                </h1>
                <p className="mt-2 text-xs text-(--fg-muted) sm:text-sm">
                  Swing across rooftops, dodge drones &amp; hazards, collect Spider-Tokens, and chase your high score.
                </p>
              </div>

              {/* Three Difficulty Cards */}
              <div className="my-5 grid gap-3 md:grid-cols-3">
                {DIFFICULTY_LIST.map((d) => {
                  const selected = snap.difficulty === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => engineRef.current?.setDifficulty(d.id)}
                      aria-pressed={selected}
                      className={`flex flex-col gap-2 border-2 p-3.5 text-left transition-all ${
                        selected
                          ? "border-(--border-strong) bg-(--bg-card) shadow-[5px_5px_0_var(--accent)]"
                          : "border-(--border) bg-(--bg-elevated)/90 hover:border-(--accent-2)"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white"
                          style={{ background: d.accent, borderColor: "var(--border-strong)" }}
                        >
                          {d.badgeText}
                        </span>
                        <span className="flex items-center gap-0.5" aria-label={`${d.stars} out of 3 difficulty`}>
                          {Array.from({ length: 3 }).map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={i < d.stars ? "fill-amber-400 text-amber-400" : "text-(--fg-muted)/40"}
                              aria-hidden
                            />
                          ))}
                        </span>
                      </div>
                      <h2 className="font-display text-xl tracking-wide text-(--fg)">
                        {d.name}
                      </h2>
                      <p className="text-[11px] leading-snug text-(--fg-muted)">{d.tagline}</p>
                      <ul className="space-y-0.5 font-mono text-[10px] text-(--fg-muted)">
                        {d.features.map((f) => (
                          <li key={f}>• {f}</li>
                        ))}
                      </ul>
                      <div className="mt-auto flex items-center justify-between border-t border-(--border) pt-2 font-mono text-[10px]">
                        <span className="text-(--fg-muted)">GOAL {d.protectorThreshold.toLocaleString()}</span>
                        <strong className="text-(--fg)">BEST {bests[d.id].toLocaleString()}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Start CTA + How to Play */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    className="btn btn-primary px-8 py-3 text-base"
                  >
                    <Play size={18} aria-hidden />
                    <span>Play {activeCfg.id.toUpperCase()}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBriefing(true)}
                    className="btn px-5 py-3 text-sm"
                  >
                    <HelpCircle size={16} aria-hidden />
                    <span>How to Play</span>
                  </button>
                </div>
                <p className="text-center font-mono text-[11px] text-(--fg-muted)">
                  <strong>Space</strong> Jump · <strong>W / Click</strong> Hold to Swing ·{" "}
                  <strong>F / E</strong> Fire Web · <strong>A/D</strong> Nudge ·{" "}
                  <strong>P</strong> Pause · <strong>R</strong> Restart
                </p>
              </div>
            </div>
          )}

          {/* SCREEN 3: PAUSE */}
          {snap.phase === "paused" && (
            <div
              role="dialog"
              aria-label="Game paused"
              className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-(--bg)/82 p-6 text-center backdrop-blur-[2px]"
            >
              <h2 className="font-display text-5xl tracking-wider text-(--fg)">
                PAUSED
              </h2>
              <p className="font-mono text-xs text-(--fg-muted)">
                Score: {snap.score.toLocaleString()} · Distance: {snap.distance}m · Tokens: {snap.tokens}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => engineRef.current?.resumeGame()}
                  className="btn btn-primary"
                >
                  <Play size={15} aria-hidden />
                  <span>Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.startGame()}
                  className="btn"
                >
                  <RotateCcw size={15} aria-hidden />
                  <span>Restart</span>
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.returnToMenu()}
                  className="btn btn-ghost"
                >
                  <span>Change Difficulty</span>
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 4: GAME OVER */}
          {snap.phase === "gameover" && (
            <div
              role="dialog"
              aria-label="Game over"
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-(--bg)/88 p-6 text-center backdrop-blur-[2px]"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-(--accent)">
                {activeCfg.name}
              </p>
              <h2 className="glitch-text font-display text-4xl text-(--fg) sm:text-6xl">
                THWIP! MISSION FAILED.
              </h2>

              {snap.protectorUnlocked && (
                <div className="inline-flex items-center gap-2 border-2 border-amber-400 bg-amber-500/20 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-200">
                  <Award size={16} aria-hidden />
                  <span>EARTH-616 PROTECTOR UNLOCKED!</span>
                </div>
              )}

              <dl className="grid w-full max-w-md grid-cols-2 gap-3 border-y border-(--border) py-4 font-mono text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-(--fg-muted)">FINAL</dt>
                  <dd className="mt-0.5 text-lg font-bold text-(--fg)">
                    {snap.score.toLocaleString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-(--fg-muted)">DIST</dt>
                  <dd className="mt-0.5 text-lg font-bold text-(--fg)">{snap.distance}m</dd>
                </div>
                <div>
                  <dt className="text-(--fg-muted)">TOKENS</dt>
                  <dd className="mt-0.5 text-lg font-bold text-(--accent-2)">{snap.tokens}</dd>
                </div>
                <div>
                  <dt className="text-(--fg-muted)">{snap.isNewBest ? "NEW BEST!" : "BEST"}</dt>
                  <dd className="mt-0.5 text-lg font-bold text-(--accent)">
                    {snap.best.toLocaleString()}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => engineRef.current?.startGame()}
                  className="btn btn-primary"
                >
                  <RotateCcw size={15} aria-hidden />
                  <span>Retry</span>
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.returnToMenu()}
                  className="btn"
                >
                  <span>Change Difficulty</span>
                </button>
                <Link href="/" className="btn btn-ghost">
                  <span>Back to Portfolio</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Touch Controls (visible during gameplay on touch/mobile screens) */}
        {snap.phase === "playing" && (
          <div className="flex items-center justify-between gap-2 border-t-2 border-(--border) bg-(--bg-elevated) px-3 py-3 md:hidden">
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                engineRef.current?.setSwingHold(true);
              }}
              onPointerUp={() => engineRef.current?.setSwingHold(false)}
              onPointerCancel={() => engineRef.current?.setSwingHold(false)}
              onPointerLeave={() => engineRef.current?.setSwingHold(false)}
              className="btn flex-1 touch-none px-2 py-3 text-[11px]"
            >
              Hold Swing
            </button>
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                engineRef.current?.fireWebProjectile();
              }}
              className="btn flex-1 touch-none border-(--accent-2) px-2 py-3 text-[11px]"
            >
              Fire Web
            </button>
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                engineRef.current?.triggerJump();
              }}
              className="btn btn-primary flex-1 touch-none px-2 py-3 text-[11px]"
            >
              Jump
            </button>
          </div>
        )}
      </div>

      <HowToPlayModal
        open={showBriefing}
        onClose={() => setShowBriefing(false)}
        onStartMission={handleStartMission}
      />
    </div>
  );
}

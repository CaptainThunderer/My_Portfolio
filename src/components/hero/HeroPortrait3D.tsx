"use client";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

interface HeroPortrait3DProps {
  name: string;
  portrait: string | null;
  shortSchool: string;
}

/**
 * Spider-Verse layered 3D portrait panel displaying the real personal photograph
 * as the default layer with a smooth, GPU-friendly cursor/touch-following radial
 * reveal mask over the Spider-Man artwork layer (zero React state updates per move).
 */
export function HeroPortrait3D({ name, portrait, shortSchool }: HeroPortrait3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    targetX: 50,
    targetY: 50,
    x: 50,
    y: 50,
    targetR: 0,
    r: 0,
    raf: 0,
  });

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, []);

  const scheduleReveal = () => {
    const s = stateRef.current;
    if (s.raf) return;

    const tick = () => {
      s.x += (s.targetX - s.x) * 0.24;
      s.y += (s.targetY - s.y) * 0.24;
      s.r += (s.targetR - s.r) * 0.2;

      const revealEl = revealRef.current;
      const ringEl = ringRef.current;

      if (revealEl) {
        const mask = `radial-gradient(circle ${s.r.toFixed(1)}px at ${s.x.toFixed(2)}% ${s.y.toFixed(2)}%, #000 0%, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0.28) 78%, transparent 100%)`;
        revealEl.style.maskImage = mask;
        revealEl.style.webkitMaskImage = mask;
        revealEl.style.opacity = s.r > 1 ? "1" : "0";
      }

      if (ringEl) {
        ringEl.style.left = `${s.x.toFixed(2)}%`;
        ringEl.style.top = `${s.y.toFixed(2)}%`;
        const d = s.r * 1.9;
        ringEl.style.width = `${d.toFixed(1)}px`;
        ringEl.style.height = `${d.toFixed(1)}px`;
        ringEl.style.opacity = s.r > 6 ? "0.6" : "0";
      }

      const moving =
        Math.abs(s.targetX - s.x) > 0.1 ||
        Math.abs(s.targetY - s.y) > 0.1 ||
        Math.abs(s.targetR - s.r) > 0.4;

      if (moving) {
        s.raf = requestAnimationFrame(tick);
      } else {
        s.raf = 0;
      }
    };

    s.raf = requestAnimationFrame(tick);
  };

  const updatePointer = (e: PointerEvent<HTMLDivElement>, activeRadius: number) => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!stage || !frame) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 3D tilt (mouse only, respects reduced-motion)
    if (e.pointerType === "mouse" && !reduced) {
      const sr = stage.getBoundingClientRect();
      const spx = (e.clientX - sr.left) / sr.width;
      const spy = (e.clientY - sr.top) / sr.height;
      const rx = (0.5 - spy) * 14;
      const ry = (spx - 0.5) * 14;
      stage.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      stage.style.setProperty("--px", `${(spx * 100).toFixed(1)}%`);
      stage.style.setProperty("--py", `${(spy * 100).toFixed(1)}%`);
    }

    // Radial portrait reveal mask inside portrait frame bounds
    if (reduced) return;
    const fr = frame.getBoundingClientRect();
    const fx = Math.max(0, Math.min(100, ((e.clientX - fr.left) / fr.width) * 100));
    const fy = Math.max(0, Math.min(100, ((e.clientY - fr.top) / fr.height) * 100));
    const s = stateRef.current;
    if (s.r < 1) {
      s.x = fx;
      s.y = fy;
    }
    s.targetX = fx;
    s.targetY = fy;
    s.targetR = activeRadius;
    scheduleReveal();
  };

  const resetPointer = () => {
    const stage = stageRef.current;
    if (stage) {
      stage.style.transform = "perspective(1200px) rotateX(0deg) rotateY(-4deg)";
    }
    stateRef.current.targetR = 0;
    scheduleReveal();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[380px] select-none py-6 md:mx-0 md:justify-self-end"
    >
      {/* Floating Spider-Verse Speech Bubble */}
      <div
        className="comic-panel absolute -left-3 -top-2 z-30 max-w-[218px] -rotate-3 px-3.5 py-2 sm:-left-10"
        style={{ boxShadow: "4px 4px 0 var(--accent-2)" }}
      >
        <p className="font-heading text-xs font-bold leading-snug text-(--fg)">
          &ldquo;Working systems beat slide-deck demos every time.&rdquo;
        </p>
        <span
          aria-hidden
          className="absolute -bottom-2.5 right-6 h-4 w-4 rotate-45 border-b-2 border-r-2 border-(--border-strong) bg-(--bg-card)"
        />
      </div>

      {/* 3D Interactive Stage */}
      <div
        ref={stageRef}
        onPointerEnter={(e) => updatePointer(e, e.pointerType === "touch" ? 86 : 96)}
        onPointerMove={(e) => updatePointer(e, e.pointerType === "touch" ? 86 : 96)}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") updatePointer(e, 86);
        }}
        onPointerUp={(e) => {
          if (e.pointerType === "touch") resetPointer();
        }}
        onPointerCancel={resetPointer}
        onPointerLeave={resetPointer}
        style={{
          transform: "perspective(1200px) rotateX(0deg) rotateY(-4deg)",
          transformStyle: "preserve-3d",
        }}
        className="group relative touch-none transition-transform duration-300 ease-out will-change-transform md:touch-auto"
      >
        {/* Layered offset Cyan/Blue back frame */}
        <div
          aria-hidden
          className="absolute -inset-2.5 -rotate-3 border-2 border-(--accent-2) bg-(--accent-2-soft)"
          style={{ transform: "translateZ(-24px) translate(12px, 12px) rotate(-3deg)" }}
        />

        {/* Layered offset Red/Accent mid frame */}
        <div
          aria-hidden
          className="absolute -inset-1.5 rotate-2 border-2 border-(--accent) bg-(--accent-soft)"
          style={{ transform: "translateZ(-12px) translate(-10px, -8px) rotate(2.5deg)" }}
        />

        {/* Dynamic Masking Tape — top right */}
        <div
          aria-hidden
          className="absolute -right-5 -top-3 z-30 h-7 w-20 rotate-[26deg] border border-white/25 bg-(--fg)/85 shadow-md"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(0,0,0,0.08) 4px, rgba(0,0,0,0.08) 8px)",
          }}
        />

        {/* Dynamic Masking Tape — bottom left (clear of ID // SPG-616) */}
        <div
          aria-hidden
          className="absolute -bottom-5 -left-6 z-30 h-6 w-16 rotate-[-26deg] border border-white/25 bg-(--accent)/90 shadow-md"
        />

        {/* Main Comic Portrait Card */}
        <div className="relative overflow-hidden border-[3px] border-(--border-strong) bg-(--bg-card) p-3 shadow-[8px_8px_0_var(--accent)]">
          <div
            ref={frameRef}
            className="relative aspect-[4/5] w-full overflow-hidden border-2 border-(--border) bg-[#f3f1eb]"
          >
            {/* Subtle comic paper halftone backing so white-bg portrait blends naturally */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(color-mix(in srgb, var(--accent-2) 55%, transparent) 1.2px, transparent 1.5px)",
                backgroundSize: "12px 12px",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 opacity-30"
              style={{
                background:
                  "radial-gradient(circle at 18% 15%, var(--accent), transparent 55%), radial-gradient(circle at 85% 85%, var(--accent-2), transparent 55%)",
              }}
            />

            {portrait ? (
              <>
                {/* Layer 1: Default Personal Portrait (always intact underneath) */}
                <Image
                  src={portrait}
                  alt={name}
                  fill
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="pointer-events-none relative z-10 object-cover object-top mix-blend-multiply contrast-[1.05]"
                  priority
                />

                {/* Layer 2: Clipped Spider-Man reveal mask following cursor / touch */}
                <div
                  ref={revealRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[#f3f1eb] opacity-0 will-change-[mask-image,opacity]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                      background:
                        "radial-gradient(circle at 20% 20%, rgba(229,43,67,0.55), transparent 58%), radial-gradient(circle at 80% 80%, rgba(22,118,210,0.55), transparent 58%)",
                    }}
                  />
                  <Image
                    src="/images/spiderman (1).png"
                    alt=""
                    fill
                    sizes="(min-width: 768px) 380px, 90vw"
                    className="object-cover object-top mix-blend-multiply contrast-[1.08]"
                    priority
                  />
                </div>

                {/* Subtle glowing rim around cursor reveal */}
                <div
                  ref={ringRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-(--accent-2) opacity-0 shadow-[0_0_24px_var(--accent),inset_0_0_16px_var(--accent-2)]"
                />
              </>
            ) : (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center text-[#101116]">
                <UserRound size={58} strokeWidth={1.5} aria-hidden />
                <p className="text-xs font-bold uppercase">Portrait Placeholder</p>
              </div>
            )}

            {/* Dynamic pointer specular glare */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(280px circle at var(--px, 50%) var(--py, 50%), rgba(255,255,255,0.18), transparent 65%)",
              }}
            />

            {/* Corner comic tag */}
            <span className="absolute right-2.5 top-2.5 z-30 border border-(--border-strong) bg-(--accent) px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-[2px_2px_0_var(--black)]">
              LIVE // 616
            </span>
          </div>

          {/* Card footer strip */}
          <div className="mt-3 flex items-center justify-between border-t border-(--border) pt-2.5 font-mono text-[11px] text-(--fg-muted)">
            <span className="font-bold text-(--fg)">ID // SPG-616</span>
            <span>{shortSchool} · B.TECH &apos;28</span>
          </div>
        </div>
      </div>

      {/* Bottom floating comic sticker */}
      <div className="absolute -bottom-2 right-2 z-30 rotate-2 border-2 border-(--border-strong) bg-(--accent-2) px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_var(--black)] sm:-right-4">
        PyPI Author · 2× 1st Prize
      </div>
    </motion.div>
  );
}

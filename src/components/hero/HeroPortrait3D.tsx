"use client";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

interface HeroPortrait3DProps {
  name: string;
  portrait: string | null;
  shortSchool: string;
}

/**
 * Spider-Verse layered 3D portrait panel displaying the real personal photograph
 * with offset red/cyan comic frames, masking tape accents, dynamic glare,
 * and personality speech bubble.
 */
export function HeroPortrait3D({ name, portrait, shortSchool }: HeroPortrait3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (
      !el ||
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 14;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    el.style.setProperty("--px", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(py * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(-4deg)";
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
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          transform: "perspective(1200px) rotateX(0deg) rotateY(-4deg)",
          transformStyle: "preserve-3d",
        }}
        className="group relative transition-transform duration-300 ease-out will-change-transform"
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
          <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-(--border) bg-[#f3f1eb]">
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
              <Image
                src={portrait}
                alt={name}
                fill
                sizes="(min-width: 768px) 380px, 90vw"
                className="relative z-10 object-cover object-top mix-blend-multiply contrast-[1.05] transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />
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
                  "radial-gradient(280px circle at var(--px, 50%) var(--py, 50%), rgba(255,255,255,0.22), transparent 65%)",
              }}
            />

            {/* Corner comic tag */}
            <span className="absolute right-2.5 top-2.5 z-20 border border-(--border-strong) bg-(--accent) px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-[2px_2px_0_var(--black)]">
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

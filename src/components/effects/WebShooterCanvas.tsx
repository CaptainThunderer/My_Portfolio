"use client";
import { useEffect, useRef } from "react";

interface WebShot {
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  progress: number;
  opacity: number;
  waveOffset: number;
  word: string;
  wordAngle: number;
  wordColor: string;
  splats: Array<{ angle: number; dist: number; r: number }>;
}

const WORDS = ["THWIP!", "BAM!", "ZAP!", "SNAP!", "POOF!"];

/**
 * Click-triggered web-shooter canvas + fleeting comic action word callouts.
 * Runs requestAnimationFrame ONLY while shots are active (zero idle GPU cost).
 * Disabled automatically on touch devices and prefers-reduced-motion.
 */
export function WebShooterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const shots: WebShot[] = [];
    let wordIndex = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const getAccentColors = () => {
      const s = getComputedStyle(document.documentElement);
      return {
        accent: s.getPropertyValue("--accent").trim() || "#E52B43",
        accent2: s.getPropertyValue("--accent-2").trim() || "#1676D2",
        fg: s.getPropertyValue("--fg").trim() || "#F3F1EB",
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { accent, accent2, fg } = getAccentColors();

      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i];
        s.progress = Math.min(1, s.progress + 0.14);
        if (s.progress >= 1) {
          s.opacity -= 0.032;
        }
        if (s.opacity <= 0) {
          shots.splice(i, 1);
          continue;
        }

        const cx = s.originX + (s.targetX - s.originX) * s.progress;
        const cy = s.originY + (s.targetY - s.originY) * s.progress;
        const angle = Math.atan2(s.targetY - s.originY, s.targetX - s.originX);
        const perpX = Math.cos(angle + Math.PI / 2);
        const perpY = Math.sin(angle + Math.PI / 2);

        ctx.save();
        ctx.globalAlpha = s.opacity;
        ctx.lineCap = "round";

        // Primary white web strand
        ctx.strokeStyle = fg;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(s.originX, s.originY);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Two intertwined wavy secondary strands
        [-1, 1].forEach((dir) => {
          ctx.strokeStyle = dir === -1 ? accent2 : fg;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          const steps = 16;
          for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const bx = s.originX + (cx - s.originX) * t;
            const by = s.originY + (cy - s.originY) * t;
            const amp = Math.sin(t * Math.PI) * 8 * dir;
            const wave = Math.sin(t * 14 + s.waveOffset) * amp;
            const px = bx + perpX * wave;
            const py = by + perpY * wave;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        });

        // Radial impact splat & rings when tip reaches target
        if (s.progress > 0.85) {
          const splatAlpha = ((s.progress - 0.85) / 0.15) * s.opacity;
          ctx.globalAlpha = splatAlpha;

          // Web rings
          ctx.strokeStyle = fg;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(s.targetX, s.targetY, 16 + (1 - s.opacity) * 20, 0, Math.PI * 2);
          ctx.stroke();

          // Radial splat droplets
          ctx.fillStyle = fg;
          for (const sp of s.splats) {
            const sx = s.targetX + Math.cos(sp.angle) * sp.dist * (1.1 - s.opacity * 0.35);
            const sy = s.targetY + Math.sin(sp.angle) * sp.dist * (1.1 - s.opacity * 0.35);
            ctx.beginPath();
            ctx.arc(sx, sy, sp.r, 0, Math.PI * 2);
            ctx.fill();
          }

          // Comic action word burst
          ctx.save();
          ctx.translate(s.targetX, s.targetY - 24 - (1 - s.opacity) * 18);
          ctx.rotate(s.wordAngle);
          ctx.font = "900 22px Impact, 'Arial Narrow Bold', sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = s.wordColor === "accent" ? accent : accent2;
          ctx.fillText(s.word, 2.5, 2.5);
          ctx.fillStyle = fg;
          ctx.fillText(s.word, 0, 0);
          ctx.restore();
        }

        ctx.restore();
      }

      if (shots.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      // Avoid interfering with form typing or dropdown controls
      if (target && target.closest("input, textarea, select")) return;

      shots.push({
        originX: window.innerWidth / 2,
        originY: window.innerHeight + 10,
        targetX: e.clientX,
        targetY: e.clientY,
        progress: 0,
        opacity: 0.92,
        waveOffset: Math.random() * Math.PI * 2,
        word: WORDS[wordIndex++ % WORDS.length],
        wordAngle: (Math.random() - 0.5) * 0.28,
        wordColor: wordIndex % 2 === 0 ? "accent" : "accent2",
        splats: Array.from({ length: 8 }, (_, idx) => ({
          angle: (idx / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.3,
          dist: 14 + Math.random() * 18,
          r: 1.5 + Math.random() * 2.2,
        })),
      });

      if (!raf) raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}

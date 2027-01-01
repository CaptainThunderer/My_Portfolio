"use client";
import { useEffect, useRef } from "react";

/**
 * Custom Spider-Verse radial web cursor + lagging trail dot.
 * Transforms dynamically over interactive elements and disables cleanly on touch & reduced-motion.
 */
export function WebCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (
      !cursor ||
      !trail ||
      !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    let raf = 0;
    let mx = -100;
    let my = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;
    let hovered = false;

    const tick = () => {
      tx += (mx - tx) * 0.22;
      ty += (my - ty) * 0.22;

      const scale = hovered ? 1.45 : 1;
      const rot = hovered ? 45 : 0;
      cursor.style.transform = `translate3d(${mx - 18}px, ${my - 18}px, 0) scale(${scale}) rotate(${rot}deg)`;
      trail.style.transform = `translate3d(${tx - 8}px, ${ty - 8}px, 0)`;

      if (Math.abs(mx - tx) > 0.4 || Math.abs(my - ty) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        tx = mx;
        ty = my;
        cursor.style.opacity = "0.95";
        trail.style.opacity = "0.65";
      }

      const target = e.target as HTMLElement | null;
      hovered = Boolean(target?.closest('a, button, [role="tab"], input, textarea, select'));
      cursor.dataset.active = hovered ? "true" : "false";

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      visible = false;
      cursor.style.opacity = "0";
      trail.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] h-4 w-4 rounded-full border border-(--accent-2) bg-(--accent-2-soft) opacity-0 transition-opacity duration-200"
      />
      <div
        ref={cursorRef}
        aria-hidden
        data-active="false"
        className="pointer-events-none fixed left-0 top-0 z-[71] h-9 w-9 opacity-0 transition-[opacity,filter] duration-150 data-[active=true]:drop-shadow-[0_0_8px_var(--accent)]"
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
          <circle cx="18" cy="18" r="12" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
          <path d="M18 2v32M2 18h32M6.5 6.5l23 23M29.5 6.5l-23 23" stroke="var(--accent)" strokeWidth="1" opacity="0.65" />
          <circle cx="18" cy="18" r="2.6" fill="var(--accent)" />
        </svg>
      </div>
    </>
  );
}

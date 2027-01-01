"use client";
import { useEffect, useRef } from "react";

export function WebCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const burst = burstRef.current;
    if (
      !cursor ||
      !burst ||
      !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    let raf = 0;
    let tx = -100;
    let ty = -100;
    let visible = false;

    const render = () => {
      cursor.style.transform = `translate3d(${tx - 16}px, ${ty - 16}px, 0)`;
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        cursor.style.opacity = "0.9";
      }
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      burst.style.transform = `translate3d(${e.clientX - 28}px, ${e.clientY - 28}px, 0)`;
      burst.style.opacity = "1";
      burst.animate(
        [
          { transform: `translate3d(${e.clientX - 28}px, ${e.clientY - 28}px, 0) scale(0.35) rotate(0deg)`, opacity: 0.95 },
          { transform: `translate3d(${e.clientX - 28}px, ${e.clientY - 28}px, 0) scale(1.6) rotate(24deg)`, opacity: 0 },
        ],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    };

    const onLeave = () => {
      visible = false;
      cursor.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 h-8 w-8 opacity-0 transition-opacity duration-200"
      >
        <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
          <circle cx="16" cy="16" r="10" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
          <path d="M16 2v28M2 16h28" stroke="var(--accent)" strokeWidth="1" opacity="0.45" />
          <circle cx="16" cy="16" r="2.2" fill="var(--accent)" />
        </svg>
      </div>
      <div
        ref={burstRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 h-14 w-14 opacity-0"
      >
        <svg viewBox="0 0 56 56" fill="none" stroke="var(--accent)" strokeWidth="1.5">
          <path d="M28 4v48M4 28h48M11 11l34 34M45 11 11 45" />
          <circle cx="28" cy="28" r="12" stroke="var(--accent-2)" strokeWidth="1.2" />
          <circle cx="28" cy="28" r="21" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>
    </>
  );
}

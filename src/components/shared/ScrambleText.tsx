"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "!@#$%&*+=-?/\\[]{}<>01";

/**
 * Hover-triggered comic/cyber text scrambler.
 * Hydration-safe: initial render always displays the exact clean string.
 */
export function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);

  const runScramble = useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    let frame = 0;
    const totalFrames = Math.max(12, text.length * 1.4);

    const step = () => {
      frame += 0.65;
      const revealed = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < revealed) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);
      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}

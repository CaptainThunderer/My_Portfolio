"use client";
import { motion, useScroll, useSpring } from "framer-motion";

/** Subtle comic-accent scroll progress bar anchored below the navbar. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="h-[2.5px] w-full origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
      }}
    />
  );
}

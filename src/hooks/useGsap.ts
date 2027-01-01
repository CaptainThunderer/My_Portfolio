"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// Runs only when motion is allowed; revert() removes tweens and triggers.
export function useGsap<T extends HTMLElement>(animate: (el: T) => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => animate(el), el);
    return () => mm.revert();
  }, [animate]);
  return ref;
}

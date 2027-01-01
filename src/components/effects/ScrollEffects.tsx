"use client";
import { useCallback, type ReactNode } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/useGsap";

export function ScrollReveal({
  children,
  className = "",
  y = 16,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const animate = useCallback(
    (el: HTMLElement) => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        }
      );
    },
    [y]
  );

  return (
    <div ref={useGsap<HTMLDivElement>(animate)} className={className}>
      {children}
    </div>
  );
}

export function Parallax({
  className = "",
  speed = 14,
}: {
  className?: string;
  speed?: number;
}) {
  const animate = useCallback(
    (el: HTMLElement) => {
      gsap.to(el, {
        yPercent: speed,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    [speed]
  );

  return <div aria-hidden ref={useGsap<HTMLDivElement>(animate)} className={className} />;
}

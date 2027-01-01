import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-20 ${className}`}
    >
      <ScrollReveal className="mb-10 max-w-3xl">
        {eyebrow && (
          <p className="comic-label mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h2
          id={`${id}-title`}
          className="font-display text-4xl tracking-wide text-(--fg) sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base leading-relaxed text-(--fg-muted) md:text-lg">
            {subtitle}
          </p>
        )}
      </ScrollReveal>
      {children}
    </section>
  );
}

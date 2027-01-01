import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";

function parseEyebrow(raw?: string): { num: string | null; label: string } {
  if (!raw) return { num: null, label: "" };
  const m = raw.match(/^(?:Chapter\s+)?(\d{2})\s*\/\/\s*(.+)$/i);
  if (m) return { num: m[1], label: m[2] };
  return { num: null, label: raw };
}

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
  const { num, label } = parseEyebrow(eyebrow);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-22 ${className}`}
    >
      <ScrollReveal className="mb-10 max-w-3xl">
        {eyebrow && (
          <div className="mb-3.5 flex items-center gap-2.5">
            {num && (
              <span className="inline-flex h-6 items-center border-2 border-(--border-strong) bg-(--accent) px-2 font-mono text-[11px] font-bold tracking-wider text-white shadow-[2px_2px_0_var(--accent-2)]">
                CH.{num}
              </span>
            )}
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-(--accent-2)">
              {label}
            </p>
          </div>
        )}

        <h2
          id={`${id}-title`}
          className="font-display text-4xl tracking-wide text-(--fg) sm:text-5xl md:text-[3.5rem]"
          style={{
            textShadow:
              "2px 0 color-mix(in srgb, var(--accent) 55%, transparent), -2px 0 color-mix(in srgb, var(--accent-2) 45%, transparent)",
          }}
        >
          {title}
        </h2>

        {/* Art-directed comic divider motif */}
        <div aria-hidden className="mt-3 flex items-center gap-2">
          <span className="h-[3px] w-14 bg-(--accent)" />
          <span className="h-2.5 w-2.5 rotate-45 border border-(--border-strong) bg-(--accent-2)" />
          <span className="h-[1.5px] w-24 bg-(--border)" />
        </div>

        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-(--fg-muted) md:text-[1.05rem]">
            {subtitle}
          </p>
        )}
      </ScrollReveal>
      {children}
    </section>
  );
}

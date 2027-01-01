import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { certifications } from "@/data/achievements";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Chapter 06 // Verified Credentials"
      title="Certifications"
      subtitle="Structured training across algorithms, cloud data engineering, AI/ML, and analytics."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <ScrollReveal key={`${cert.issuer}-${cert.title}`} className="h-full">
            <article className="comic-panel flex h-full flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="grid h-9 w-9 shrink-0 place-items-center border border-(--accent-2) bg-(--accent-2-soft) text-(--accent-2)">
                  <BadgeCheck size={18} aria-hidden />
                </span>
                {cert.date && (
                  <span className="font-mono text-[11px] text-(--fg-muted)">
                    {cert.date}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-heading text-base font-bold leading-snug text-(--fg)">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-(--fg-muted)">
                  {cert.issuer}
                </p>
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-2 font-mono text-xs font-bold text-(--accent-2) transition-colors hover:text-(--fg)"
                >
                  <span>Verify Certificate</span>
                  <ArrowUpRight size={13} aria-hidden />
                </a>
              )}
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

import { Briefcase, Calendar } from "lucide-react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { experience } from "@/data/experience";

export function Timeline() {
  return (
    <Section
      id="experience"
      eyebrow="Chapter 04 // Industry & Technical Experience"
      title="Experience Timeline"
      subtitle="Internships across applied AI/ML, data science, and railway communication systems."
    >
      <ol className="relative space-y-6 border-l-4 border-(--accent) pl-6 md:pl-8">
        {experience.map((item) => (
          <li key={`${item.organization}-${item.period}`} className="relative">
            <span
              aria-hidden
              className="absolute -left-[2.15rem] top-6 grid h-4 w-4 place-items-center border-2 border-(--border-strong) bg-(--accent) md:-left-[2.65rem]"
            />
            <ScrollReveal>
              <article className="comic-panel flex flex-col gap-3 p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-(--accent-2)">
                    <Briefcase size={13} aria-hidden />
                    {item.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-(--border) bg-(--bg-elevated) px-2.5 py-0.5 font-mono text-xs text-(--fg-muted)">
                    <Calendar size={12} aria-hidden />
                    {item.period}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl tracking-wide text-(--fg) sm:text-3xl">
                    {item.organization}
                  </h3>
                  <p className="font-heading mt-0.5 text-sm font-semibold text-(--accent)">
                    {item.title}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-(--fg-muted)">
                  {item.summary}
                </p>
              </article>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

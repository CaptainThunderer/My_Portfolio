import { Trophy, Users } from "lucide-react";
import { Tilt } from "@/components/effects/Tilt";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { awards, leadership } from "@/data/achievements";

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Chapter 05 // Impact & Recognition"
      title="Leadership & Achievements"
      subtitle="Hackathon first prizes earned for AI Suite alongside technical mentoring and campus event coordination."
    >
      {/* Awards Highlight Row */}
      <div className="mb-10 grid gap-6 md:grid-cols-2">
        {awards.map((award) => (
          <ScrollReveal key={award.event} className="h-full">
            <Tilt maxDeg={4} className="h-full">
              <article className="comic-panel relative flex h-full flex-col gap-3 overflow-hidden p-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25"
                  style={{ background: "var(--accent)", filter: "blur(32px)" }}
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center border-2 border-(--accent) bg-(--accent-soft) text-(--accent)">
                    <Trophy size={22} aria-hidden />
                  </div>
                  <span className="border-2 border-(--accent) bg-(--accent) px-3 py-1 font-mono text-sm font-bold text-white shadow-[3px_3px_0_var(--accent-2)]">
                    {award.prize}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-(--accent-2)">
                    {award.event} · {award.project}
                  </p>
                  <h3 className="font-display mt-1 text-3xl text-(--fg)">
                    {award.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-(--fg-muted)">
                  {award.note}
                </p>
              </article>
            </Tilt>
          </ScrollReveal>
        ))}
      </div>

      {/* Leadership Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {leadership.map((item) => (
          <ScrollReveal key={item.organization} className="h-full">
            <article className="comic-panel flex h-full flex-col gap-3 p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-(--accent-2)">
                  <Users size={14} aria-hidden />
                  {item.period}
                </span>
                {item.scale && (
                  <span className="border border-(--border) bg-(--bg-soft) px-2 py-0.5 font-mono text-[11px] font-semibold text-(--fg)">
                    {item.scale}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-heading text-lg font-bold text-(--fg)">
                  {item.organization}
                </h3>
                <p className="text-sm font-semibold text-(--accent)">
                  {item.role}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-(--fg-muted)">
                {item.summary}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

import { GraduationCap, Compass, Cpu } from "lucide-react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { profile } from "@/data/profile";

export function Origin() {
  return (
    <Section
      id="origin"
      eyebrow="Chapter 01 // Background"
      title="Origin Story"
      subtitle="Data Science undergraduate building practical AI systems, static analysis tools, and backend services."
    >
      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
        {/* Main narrative comic panel */}
        <ScrollReveal className="comic-panel flex flex-col justify-between gap-6 p-6 md:p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-(--accent)">
              <Compass size={20} aria-hidden />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.15em]">
                Engineering Journey
              </span>
            </div>
            <p className="text-base leading-relaxed text-(--fg)">
              {profile.summary}
            </p>
            <p className="text-sm leading-relaxed text-(--fg-muted) md:text-base">
              {profile.philosophy}
            </p>
          </div>

          <div className="border-t border-(--border) pt-5">
            <div className="mb-3 flex items-center gap-2 text-(--accent-2)">
              <Cpu size={16} aria-hidden />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.14em]">
                Core Interests
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="border border-(--border) bg-(--bg-elevated) px-3 py-1.5 text-xs font-medium text-(--fg)"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Education panel */}
        <ScrollReveal className="comic-panel flex flex-col gap-5 p-6 md:p-8" y={28}>
          <div className="flex items-center gap-2.5 text-(--accent-2)">
            <GraduationCap size={20} aria-hidden />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.15em]">
              Education
            </span>
          </div>

          <div className="space-y-2 border-l-4 border-(--accent) pl-4">
            <h3 className="font-heading text-lg font-bold text-(--fg)">
              {profile.education.school}
            </h3>
            <p className="text-sm font-medium text-(--fg-muted)">
              {profile.education.degree}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-(--fg)">
              <span className="border border-(--border) bg-(--bg-soft) px-2 py-0.5">
                {profile.education.period}
              </span>
              <span className="border border-(--accent) bg-(--accent-soft) px-2 py-0.5 font-bold">
                CGPA: {profile.education.cgpa}
              </span>
            </div>
          </div>

          <div className="space-y-3 border-t border-(--border) pt-5">
            {profile.earlierEducation.map((edu) => (
              <div
                key={edu.school}
                className="flex items-start justify-between gap-4 border border-(--border) bg-(--bg-elevated) p-3.5"
              >
                <div>
                  <p className="font-heading text-sm font-bold text-(--fg)">
                    {edu.school}
                  </p>
                  <p className="text-xs text-(--fg-muted)">{edu.program}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-(--accent-2)">
                  {edu.score}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}

import { Brain, Code2, Database, Server, Wrench } from "lucide-react";
import { Tilt } from "@/components/effects/Tilt";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { skills } from "@/data/skills";
import type { SkillGroup } from "@/types";

const ICONS: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  server: Server,
  brain: Brain,
  database: Database,
  wrench: Wrench,
};

export function Powers() {
  return (
    <Section
      id="powers"
      eyebrow="Chapter 02 // Technical Stack"
      title="Superpowers"
      subtitle="Core languages, frameworks, AI/ML libraries, databases, and developer tooling I build with."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => {
          const Icon = ICONS[group.icon];
          return (
            <ScrollReveal key={group.category} className="h-full">
              <Tilt maxDeg={4}>
                <article className="comic-panel flex h-full flex-col gap-4 p-5">
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center border-2 border-(--accent) bg-(--accent-soft) text-(--fg)">
                      <Icon size={20} aria-hidden />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-(--fg)">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-(--fg-muted)">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-(--border) bg-(--bg-elevated) px-2.5 py-1 font-mono text-xs font-medium text-(--fg) transition-colors hover:border-(--accent-2) hover:bg-(--accent-2-soft)"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </ScrollReveal>
          );
        })}
      </div>
    </Section>
  );
}

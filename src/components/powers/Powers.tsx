"use client";
import { motion } from "framer-motion";
import { ArrowDown, Brain, Code2, Database, Server, Wrench, X } from "lucide-react";
import { Tilt } from "@/components/effects/Tilt";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { Section } from "@/components/shared/Section";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { useSkillHighlight } from "@/providers/SkillHighlightProvider";
import type { SkillGroup } from "@/types";

const ICONS: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  server: Server,
  brain: Brain,
  database: Database,
  wrench: Wrench,
};

function countMatches(skill: string): number {
  const needle = skill.toLowerCase();
  return projects.filter((p) =>
    p.stack.some((t) => {
      const hay = t.toLowerCase();
      return hay === needle || hay.includes(needle) || needle.includes(hay);
    })
  ).length;
}

export function Powers() {
  const { activeSkill, toggleSkill, clearSkill } = useSkillHighlight();

  return (
    <Section
      id="powers"
      eyebrow="Chapter 02 // Technical Stack"
      title="Superpowers"
      subtitle="Click any skill tag used in my Mission Archive to highlight matching projects below."
    >
      {activeSkill && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-2 border-(--accent-2) bg-(--accent-2-soft) px-4 py-2.5 text-sm"
        >
          <span>
            Highlighting projects using{" "}
            <strong className="font-mono text-(--fg)">{activeSkill}</strong>
          </span>
          <div className="flex items-center gap-2">
            <a href="#missions" className="btn btn-ghost px-3 py-1 text-xs">
              <span>Jump to Missions</span>
              <ArrowDown size={13} aria-hidden />
            </a>
            <button
              type="button"
              onClick={clearSkill}
              className="btn btn-ghost px-3 py-1 text-xs"
            >
              <X size={13} aria-hidden />
              <span>Clear</span>
            </button>
          </div>
        </motion.div>
      )}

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
                    {group.skills.map((skill, idx) => {
                      const matches = countMatches(skill);
                      const isActive = activeSkill === skill;
                      return (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, scale: 0.92 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.25) }}
                        >
                          <button
                            type="button"
                            onClick={() => (matches > 0 ? toggleSkill(skill) : undefined)}
                            aria-pressed={isActive}
                            title={
                              matches > 0
                                ? `Highlight ${matches} project${matches > 1 ? "s" : ""} using ${skill}`
                                : skill
                            }
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs font-medium transition-all ${
                              isActive
                                ? "border-(--border-strong) bg-(--accent) text-white shadow-[3px_3px_0_var(--accent-2)]"
                                : matches > 0
                                  ? "border-(--border) bg-(--bg-elevated) text-(--fg) hover:-translate-y-0.5 hover:border-(--accent-2) hover:bg-(--accent-2-soft)"
                                  : "cursor-default border-(--border) bg-(--bg-elevated)/70 text-(--fg-muted)"
                            }`}
                          >
                            <span>{skill}</span>
                            {matches > 0 && (
                              <span
                                className={`text-[10px] font-bold ${
                                  isActive ? "text-white/90" : "text-(--accent-2)"
                                }`}
                              >
                                {matches}
                              </span>
                            )}
                          </button>
                        </motion.li>
                      );
                    })}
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

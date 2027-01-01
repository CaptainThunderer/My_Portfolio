"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, Sparkles, X } from "lucide-react";
import { Tilt } from "@/components/effects/Tilt";
import { ProjectArtwork } from "@/components/shared/ProjectArtwork";
import { Section } from "@/components/shared/Section";
import { projects } from "@/data/projects";
import { useSkillHighlight } from "@/providers/SkillHighlightProvider";
import type { Project, ProjectFilter } from "@/types";

const STATUS_STYLE: Record<Project["statusTone"], string> = {
  released:
    "border-[var(--status-released-border)] bg-[var(--status-released-bg)] text-[var(--status-released-fg)]",
  active: "border-(--accent-2) bg-(--accent-2-soft) text-(--fg)",
  completed: "border-(--border-strong) bg-(--bg-soft) text-(--fg)",
  prototype:
    "border-[var(--status-prototype-border)] bg-[var(--status-prototype-bg)] text-[var(--status-prototype-fg)]",
};

const FILTERS: Array<{ id: ProjectFilter; label: string }> = [
  { id: "all", label: "All Missions" },
  { id: "flagship", label: "Flagship" },
  { id: "ai-data", label: "AI & Data" },
  { id: "fullstack", label: "Backend & Full-Stack" },
];

function projectMatchesSkill(project: Project, skill: string | null): boolean {
  if (!skill) return false;
  const needle = skill.toLowerCase();
  return project.stack.some((t) => {
    const hay = t.toLowerCase();
    return hay === needle || hay.includes(needle) || needle.includes(hay);
  });
}

function ProjectCard({
  project,
  featured = false,
  highlighted = false,
  dimmed = false,
}: {
  project: Project;
  featured?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
}) {
  return (
    <Tilt maxDeg={featured ? 4 : 5} className="h-full">
      <article
        className={`comic-panel flex h-full flex-col overflow-hidden transition-all duration-300 ${
          highlighted
            ? "border-(--accent-2) ring-2 ring-(--accent-2) ring-offset-2 ring-offset-(--bg)"
            : ""
        } ${dimmed ? "opacity-40 grayscale-[35%] hover:opacity-90 hover:grayscale-0" : ""}`}
      >
        <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-offset-[-3px]">
          {project.thumbnail ? (
            <div className={`relative w-full overflow-hidden border-b-2 border-(--border) ${featured ? "h-60" : "h-44"}`}>
              <Image
                src={project.thumbnail}
                alt={`${project.title} preview`}
                fill
                sizes={featured ? "(min-width: 768px) 540px, 100vw" : "(min-width: 1024px) 360px, 100vw"}
                className="object-cover transition-transform duration-300 group-hover/tilt:scale-[1.03]"
              />
            </div>
          ) : (
            <ProjectArtwork variant={project.artworkVariant} compact={!featured} />
          )}
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-(--accent)">
              {featured && <Sparkles size={13} aria-hidden />}
              {project.missionCode}
            </span>
            <span
              className={`border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${STATUS_STYLE[project.statusTone]}`}
            >
              {project.status}
            </span>
          </div>

          <div>
            <Link href={`/projects/${project.slug}`} className="group/title inline-block">
              <h3
                className={`font-display text-(--fg) transition-colors group-hover/title:text-(--accent) ${
                  featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
                }`}
              >
                {project.title}
              </h3>
            </Link>
            <p className="font-heading mt-1 text-sm font-semibold text-(--fg-muted)">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-(--fg-muted)">
            {project.description}
          </p>

          {project.recognition && project.recognition.length > 0 && (
            <ul className="space-y-1.5 border-l-2 border-(--accent) pl-3">
              {project.recognition.map((rec) => (
                <li key={rec} className="flex items-center gap-1.5 text-xs font-semibold text-(--fg)">
                  <Award size={14} className="shrink-0 text-(--accent)" aria-hidden />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          )}

          <ul className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 8 : 6).map((tech) => (
              <li
                key={tech}
                className="border border-(--border) bg-(--bg-elevated) px-2 py-0.5 font-mono text-[11px] text-(--fg)"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-(--border) pt-4">
            <Link href={`/projects/${project.slug}`} className="btn btn-primary px-3.5 py-2 text-xs">
              <span>Mission Briefing</span>
              <ArrowRight size={14} aria-hidden />
            </Link>
            {project.extraLinks?.slice(0, 1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost px-3 py-2 text-xs"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={13} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

export function Missions() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const { activeSkill, clearSkill } = useSkillHighlight();
  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.filterGroup === filter);
  const featured = filter === "all" ? filtered.filter((p) => p.featured) : [];
  const rest = filter === "all" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <Section
      id="missions"
      eyebrow="Chapter 03 // Selected Engineering Work"
      title="Mission Archive"
      subtitle="Flagship open-source tooling, award-winning desktop AI systems, applied ML apps, and full-stack engineering projects."
    >
      {/* Subtle comic action word callout */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-14 hidden rotate-[8deg] border-2 border-(--border-strong) bg-(--accent-2) px-3 py-0.5 font-display text-lg tracking-wider text-white shadow-[3px_3px_0_var(--accent)] md:inline-block"
      >
        POOF!
      </span>

      {/* Active Skill Highlight Banner */}
      {activeSkill && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-2 border-(--accent-2) bg-(--accent-2-soft) px-4 py-2 text-sm">
          <span>
            Showing matches for skill:{" "}
            <strong className="font-mono text-(--fg)">{activeSkill}</strong>
          </span>
          <button
            type="button"
            onClick={clearSkill}
            className="btn btn-ghost px-2.5 py-1 text-xs"
          >
            <X size={13} aria-hidden />
            <span>Clear Highlight</span>
          </button>
        </div>
      )}

      {/* Interactive filter pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={`border-2 px-3.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                active
                  ? "border-(--border-strong) bg-(--accent) text-white shadow-[3px_3px_0_var(--accent-2)]"
                  : "border-(--border) bg-(--bg-elevated) text-(--fg-muted) hover:border-(--accent-2) hover:text-(--fg)"
              }`}
            >
              {item.label}
              <span className="ml-1.5 font-mono text-[10px] opacity-80">
                {item.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.filterGroup === item.id).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flagship row when showing all */}
      {featured.length > 0 && (
        <div className="mb-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => {
            const matched = projectMatchesSkill(project, activeSkill);
            const spanTablet = idx === 2 ? "md:col-span-2 lg:col-span-1" : "";
            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`h-full ${spanTablet}`}
              >
                <ProjectCard
                  project={project}
                  featured
                  highlighted={matched}
                  dimmed={Boolean(activeSkill && !matched)}
                />
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Archive / filtered grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((project) => {
          const matched = projectMatchesSkill(project, activeSkill);
          return (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                featured={project.featured && filter === "flagship"}
                highlighted={matched}
                dimmed={Boolean(activeSkill && !matched)}
              />
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

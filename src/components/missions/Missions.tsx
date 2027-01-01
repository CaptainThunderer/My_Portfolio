import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Sparkles } from "lucide-react";
import { Tilt } from "@/components/effects/Tilt";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { ProjectArtwork } from "@/components/shared/ProjectArtwork";
import { Section } from "@/components/shared/Section";
import { archiveProjects, featuredProjects } from "@/data/projects";
import type { Project } from "@/types";

const STATUS_STYLE: Record<Project["statusTone"], string> = {
  released: "border-emerald-400/70 bg-emerald-500/15 text-emerald-200",
  active: "border-(--accent-2) bg-(--accent-2-soft) text-(--fg)",
  completed: "border-(--border-strong) bg-(--bg-soft) text-(--fg)",
  prototype: "border-amber-400/70 bg-amber-500/15 text-amber-200",
};

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Tilt maxDeg={featured ? 4 : 5} className="h-full">
      <article className="comic-panel flex h-full flex-col overflow-hidden">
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
              <h3 className={`font-display text-(--fg) transition-colors group-hover/title:text-(--accent) ${featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>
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
                <li
                  key={rec}
                  className="flex items-center gap-1.5 text-xs font-semibold text-(--fg)"
                >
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
            <Link
              href={`/projects/${project.slug}`}
              className="btn btn-primary px-3.5 py-2 text-xs"
            >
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
  return (
    <Section
      id="missions"
      eyebrow="Chapter 03 // Selected Engineering Work"
      title="Mission Archive"
      subtitle="Flagship open-source tooling, award-winning desktop AI systems, and backend engineering projects."
    >
      {/* Flagship missions */}
      <div className="grid gap-7 lg:grid-cols-2">
        {featuredProjects.map((project) => (
          <ScrollReveal key={project.slug} className="h-full">
            <ProjectCard project={project} featured />
          </ScrollReveal>
        ))}
      </div>

      {/* Supporting archive */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {archiveProjects.map((project) => (
          <ScrollReveal key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

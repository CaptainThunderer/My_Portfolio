import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Award, CheckCircle2, Layers, ShieldAlert } from "lucide-react";
import { ProjectArtwork } from "@/components/shared/ProjectArtwork";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p
    ? {
        title: `${p.missionCode}: ${p.title}`,
        description: p.description,
        openGraph: { title: `${p.title} | EARTH-616`, description: p.description },
      }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:py-16">
      <Link
        href="/#missions"
        className="btn btn-ghost mb-8 inline-flex px-3.5 py-2 text-xs"
      >
        <ArrowLeft size={14} aria-hidden />
        <span>Back to Mission Archive</span>
      </Link>

      {/* Header */}
      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="comic-label">{p.missionCode}</span>
          <span className="border border-(--border) bg-(--bg-elevated) px-2.5 py-1 font-mono text-xs text-(--fg-muted)">
            {p.category}
          </span>
          <span className="border border-(--accent-2) bg-(--accent-2-soft) px-2.5 py-1 font-mono text-xs font-semibold text-(--fg)">
            {p.status}
          </span>
        </div>

        <h1 className="glitch-text font-display text-5xl text-(--fg) sm:text-7xl">
          {p.title}
        </h1>
        <p className="font-heading text-lg font-medium text-(--fg-muted) sm:text-xl">
          {p.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {p.extraLinks?.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={idx === 0 ? "btn btn-primary" : "btn"}
            >
              <span>{link.label}</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
          ))}
        </div>
      </header>

      {/* Visual */}
      <div className="comic-panel mb-10 overflow-hidden">
        {p.thumbnail ? (
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={p.thumbnail}
              alt={`${p.title} screenshot`}
              fill
              sizes="(min-width: 768px) 896px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <ProjectArtwork variant={p.artworkVariant} />
        )}
      </div>

      {/* Recognition banner */}
      {p.recognition && p.recognition.length > 0 && (
        <div className="comic-panel mb-8 border-(--accent) bg-(--accent-soft) p-5">
          <p className="mb-2 flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-widest text-(--fg)">
            <Award size={16} className="text-(--accent)" aria-hidden />
            Recognition
          </p>
          <ul className="space-y-1 text-sm font-semibold text-(--fg)">
            {p.recognition.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Version / Scope Note */}
      {p.versionNote && (
        <div className="mb-8 flex items-start gap-3 border-l-4 border-(--accent-2) bg-(--bg-elevated) px-4 py-3 text-sm text-(--fg-muted)">
          <ShieldAlert size={18} className="mt-0.5 shrink-0 text-(--accent-2)" aria-hidden />
          <span>{p.versionNote}</span>
        </div>
      )}

      {/* Overview */}
      <section className="mb-10 space-y-3">
        <h2 className="font-display text-3xl text-(--fg)">Overview</h2>
        <p className="text-base leading-relaxed text-(--fg-muted)">{p.longDescription}</p>
        <p className="font-mono text-xs text-(--fg-muted)">
          <strong className="text-(--fg)">Role:</strong> {p.role}
        </p>
      </section>

      {/* Problem & Solution */}
      <div className="mb-10 grid gap-6 md:grid-cols-2">
        <section className="comic-panel space-y-2 p-6">
          <h2 className="font-display text-2xl text-(--accent)">Problem</h2>
          <p className="text-sm leading-relaxed text-(--fg-muted)">{p.problem}</p>
        </section>
        <section className="comic-panel space-y-2 p-6">
          <h2 className="font-display text-2xl text-(--accent-2)">Solution</h2>
          <p className="text-sm leading-relaxed text-(--fg-muted)">{p.solution}</p>
        </section>
      </div>

      {/* Key Features */}
      <section className="mb-10 space-y-4">
        <h2 className="font-display text-3xl text-(--fg)">Key Capabilities</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {p.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 border border-(--border) bg-(--bg-elevated) p-3.5 text-sm text-(--fg)"
            >
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-(--accent)" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Architecture */}
      <section className="mb-10 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-3xl text-(--fg)">
          <Layers size={24} className="text-(--accent-2)" aria-hidden />
          Architecture
        </h2>
        <ol className="space-y-3">
          {p.architecture.map((step, i) => (
            <li
              key={step}
              className="flex items-start gap-3 border-l-2 border-(--accent-2) bg-(--bg-elevated) p-4 text-sm leading-relaxed text-(--fg-muted)"
            >
              <span className="font-mono text-xs font-bold text-(--accent)">
                0{i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Tech Stack */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl text-(--fg)">Technology Stack</h2>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((tech) => (
            <li
              key={tech}
              className="border-2 border-(--border) bg-(--bg-card) px-3 py-1.5 font-mono text-xs font-semibold text-(--fg)"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

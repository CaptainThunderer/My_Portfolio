"use client";
import { Download, Printer, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/effects/ScrollEffects";
import { ExternalLink } from "@/components/shared/ExternalLink";
import { Section } from "@/components/shared/Section";
import { awards, certifications, leadership } from "@/data/achievements";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

export function ResumeSection() {
  return (
    <Section
      id="resume"
      eyebrow="Chapter 07 // Public Curriculum Vitae"
      title="Resume"
      subtitle="Structured public summary redacted of private phone details. Print or save as PDF directly, or link a PDF in public/resume/."
    >
      {/* Controls */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 border border-(--accent-2)/60 bg-(--accent-2-soft) px-3 py-1.5 text-xs text-(--fg)">
          <ShieldCheck size={15} className="text-(--accent-2)" aria-hidden />
          <span>Public preview redacts phone number · PDF downloads directly</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-primary"
          >
            <Printer size={15} aria-hidden />
            <span>Print / Save PDF</span>
          </button>
          <ExternalLink
            href={profile.resumeUrl}
            label="Download PDF"
            download="Sai_Phaneendhra_Gaddam_Resume.pdf"
            icon={<Download size={15} aria-hidden />}
            showArrow={false}
          />
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <ScrollReveal>
        <div
          id="resume-sheet"
          className="comic-panel space-y-6 bg-(--bg-card) p-6 sm:p-8 md:p-10"
        >
          {/* Header */}
          <div className="flex flex-col gap-2 border-b-2 border-(--border) pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-3xl text-(--fg) sm:text-4xl">
                {profile.name}
              </h3>
              <p className="font-heading text-sm font-semibold text-(--accent)">
                {profile.positioning}
              </p>
            </div>
            <div className="space-y-0.5 text-xs text-(--fg-muted) sm:text-right">
              <p>{profile.location}</p>
              {profile.links.email && <p>{profile.links.email}</p>}
              <p>github.com/CaptainThunderer</p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-(--accent-2)">
              Education
            </h4>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-(--fg)">
                {profile.education.school} — {profile.education.degree}
              </p>
              <span className="font-mono text-xs text-(--fg-muted)">
                {profile.education.period} · CGPA {profile.education.cgpa}
              </span>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3 border-t border-(--border) pt-5">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-(--accent-2)">
              Experience
            </h4>
            <div className="grid gap-3 md:grid-cols-3">
              {experience.map((e) => (
                <div key={e.organization} className="border border-(--border) bg-(--bg-elevated) p-3.5">
                  <p className="font-heading text-sm font-bold text-(--fg)">{e.organization}</p>
                  <p className="text-xs font-semibold text-(--accent)">{e.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-(--fg-muted)">{e.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Summary */}
          <div className="space-y-2 border-t border-(--border) pt-5">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-(--accent-2)">
              Technical Skills
            </h4>
            <div className="space-y-1.5 text-sm text-(--fg-muted)">
              {skills.map((g) => (
                <p key={g.category}>
                  <strong className="text-(--fg)">{g.category}:</strong> {g.skills.join(", ")}
                </p>
              ))}
            </div>
          </div>

          {/* Awards & Leadership + Certs */}
          <div className="grid gap-6 border-t border-(--border) pt-5 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-(--accent-2)">
                Awards & Leadership
              </h4>
              <ul className="space-y-1 text-xs leading-relaxed text-(--fg-muted)">
                {awards.map((a) => (
                  <li key={a.event}>
                    <strong className="text-(--fg)">{a.title} — {a.event} ({a.prize})</strong> for {a.project}
                  </li>
                ))}
                {leadership.map((l) => (
                  <li key={l.organization}>
                    <strong className="text-(--fg)">{l.role}</strong>, {l.organization}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-(--accent-2)">
                Certifications
              </h4>
              <ul className="space-y-1 text-xs leading-relaxed text-(--fg-muted)">
                {certifications.map((c) => (
                  <li key={`${c.issuer}-${c.title}`}>
                    <strong className="text-(--fg)">{c.title}</strong> — {c.issuer}
                    {c.date ? ` (${c.date})` : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}

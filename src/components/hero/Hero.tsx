import Image from "next/image";
import { ArrowDownRight, Download, Mail, MapPin, UserRound } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";
import { Parallax } from "@/components/effects/ScrollEffects";
import { ExternalLink } from "@/components/shared/ExternalLink";
import { profile } from "@/data/profile";

export function Hero() {
  const { links, portrait } = profile;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-(--border) py-16 md:py-24"
    >
      {/* Layered halftone + grid + subtle radial glow with scroll parallax */}
      <Parallax className="halftone pointer-events-none absolute -inset-12 -z-20 opacity-55" speed={16} />
      <div aria-hidden className="comic-grid pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 18% 22%, var(--glow-1), transparent 42%), radial-gradient(circle at 86% 68%, var(--glow-2), transparent 46%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.35fr_0.85fr]">
        {/* Left column — Identity & CTAs */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="comic-label">
              <span className="h-2 w-2 rounded-full bg-(--accent)" aria-hidden />
              {profile.identityLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-(--fg-muted)">
              <MapPin size={13} aria-hidden />
              {profile.location}
            </span>
          </div>

          <div>
            <h1 className="glitch-text font-display text-5xl leading-[0.98] text-(--fg) sm:text-7xl lg:text-[5.25rem]">
              {profile.displayName}
            </h1>
            <p className="font-heading mt-4 text-lg font-bold tracking-wider text-(--accent) sm:text-xl">
              {profile.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-(--fg) sm:text-lg">
            {profile.tagline}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-(--fg-muted) sm:text-base">
            {profile.intro}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#missions" className="btn btn-primary">
              <span>View Missions</span>
              <ArrowDownRight size={16} aria-hidden />
            </a>
            <ExternalLink
              href={profile.resumeUrl}
              label="Download Resume"
              icon={<Download size={15} aria-hidden />}
              showArrow={false}
            />
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <ExternalLink
              href={links.github}
              label="GitHub"
              variant="ghost"
              icon={<GitHubIcon size={16} />}
              className="px-3.5 py-2 text-xs"
            />
            <ExternalLink
              href={links.linkedin}
              label="LinkedIn"
              variant="ghost"
              icon={<LinkedInIcon size={16} />}
              className="px-3.5 py-2 text-xs"
            />
            <ExternalLink
              href={links.email ? `mailto:${links.email}` : null}
              label="Email"
              variant="ghost"
              icon={<Mail size={16} aria-hidden />}
              showArrow={false}
              className="px-3.5 py-2 text-xs"
            />
          </div>
        </div>

        {/* Right column — Clean Portrait Frame */}
        <div className="mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
          <div className="comic-panel relative rotate-1 overflow-hidden p-3 transition-transform duration-300 hover:rotate-0">
            <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden border-2 border-(--border) bg-(--bg-elevated)">
              <div aria-hidden className="halftone-subtle absolute inset-0" />
              <div aria-hidden className="action-lines absolute inset-0 opacity-60" />

              {portrait ? (
                <Image
                  src={portrait}
                  alt={profile.name}
                  fill
                  sizes="(min-width: 768px) 360px, 90vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
                  <div className="grid h-24 w-24 place-items-center border-2 border-(--accent) bg-(--bg) text-(--fg) shadow-[4px_4px_0_var(--accent-2)]">
                    <UserRound size={48} strokeWidth={1.5} aria-hidden />
                  </div>
                  <div className="space-y-1">
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-(--accent)">
                      Portrait Placeholder
                    </p>
                    <p className="text-xs text-(--fg-muted)">
                      Drop an actual portrait in{" "}
                      <code className="text-(--fg)">public/images/</code>
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-(--border) pt-2.5 font-mono text-[11px] text-(--fg-muted)">
              <span>ID // 616-SPG</span>
              <span>{profile.education.shortName} · &apos;28</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

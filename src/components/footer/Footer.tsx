import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-(--accent) bg-(--bg-elevated)">
      <div aria-hidden className="halftone-subtle pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="font-display text-2xl tracking-wider text-(--fg)">
            EARTH-616 // {profile.name}
          </p>
          <p className="text-xs text-(--fg-muted)">
            {profile.positioning} · © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center border border-(--border) bg-(--bg) text-(--fg-muted) transition-colors hover:border-(--accent) hover:text-(--fg)"
            >
              <GitHubIcon size={16} />
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center border border-(--border) bg-(--bg) text-(--fg-muted) transition-colors hover:border-(--accent) hover:text-(--fg)"
            >
              <LinkedInIcon size={16} />
            </a>
          )}
          {profile.links.email && (
            <a
              href={`mailto:${profile.links.email}`}
              aria-label="Email"
              className="grid h-9 w-9 place-items-center border border-(--border) bg-(--bg) text-(--fg-muted) transition-colors hover:border-(--accent) hover:text-(--fg)"
            >
              <Mail size={16} aria-hidden />
            </a>
          )}
          <Link
            href="/#top"
            className="btn btn-ghost px-3 py-1.5 text-xs"
          >
            <span>Top</span>
            <ArrowUp size={13} aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}

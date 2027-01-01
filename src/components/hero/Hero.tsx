"use client";
import type { CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Mail, MapPin } from "lucide-react";
import { Parallax } from "@/components/effects/ScrollEffects";
import { HeroPortrait3D } from "@/components/hero/HeroPortrait3D";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { ExternalLink } from "@/components/shared/ExternalLink";
import { ScrambleText } from "@/components/shared/ScrambleText";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";
import { profile } from "@/data/profile";

export function Hero() {
  const { links, portrait } = profile;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-(--border) py-14 md:py-20 lg:py-24"
    >
      {/* Layered original Spider-Verse rooftop artwork backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-25 overflow-hidden">
        <Image
          src="/images/spider-verse-hero-art.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-300"
          style={{
            opacity: "var(--hero-art-opacity)",
            mixBlendMode: "var(--hero-art-blend)" as CSSProperties["mixBlendMode"],
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 72%, transparent) 48%, color-mix(in srgb, var(--bg) 52%, transparent) 100%), linear-gradient(180deg, transparent 55%, var(--bg) 100%)",
          }}
        />
      </div>
      {/* Layered halftone + comic grid + action rays + scroll parallax */}
      <Parallax className="halftone pointer-events-none absolute -inset-12 -z-20 opacity-45" speed={18} />
      <div aria-hidden className="comic-grid pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 14% 20%, var(--glow-1), transparent 44%), radial-gradient(circle at 86% 65%, var(--glow-2), transparent 46%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.32fr_0.88fr] lg:gap-16">
        {/* Left column — Identity, Positioning & CTAs */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="comic-label">
              <span className="h-2 w-2 rounded-full bg-(--accent)" aria-hidden />
              {profile.identityLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-(--fg-muted)">
              <MapPin size={13} aria-hidden />
              {profile.location}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h1 className="glitch-text font-display text-5xl leading-[0.96] text-(--fg) sm:text-7xl lg:text-[5.5rem]">
              <ScrambleText text={profile.displayName} />
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <p className="font-heading text-lg font-bold tracking-wider text-(--accent) sm:text-xl">
                {profile.role}
              </p>
              <span aria-hidden className="text-(--border)">·</span>
              <span className="border border-(--accent-2) bg-(--accent-2-soft) px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-(--fg)">
                Data Science &apos;28
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="space-y-3"
          >
            <p className="max-w-2xl text-base font-medium leading-relaxed text-(--fg) sm:text-lg">
              {profile.tagline}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-(--fg-muted) sm:text-base">
              {profile.intro}
            </p>
          </motion.div>

          {/* Key Fact Strip */}
          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="grid max-w-xl grid-cols-3 gap-3 border-y border-(--border) py-4"
          >
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-(--fg-muted)">
                PyPI Core
              </dt>
              <dd className="font-heading mt-0.5 text-lg font-bold text-(--fg)">
                <AnimatedCounter value={3.1} decimals={1} prefix="v" suffix=".0" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-(--fg-muted)">
                Hackathons
              </dt>
              <dd className="font-heading mt-0.5 text-lg font-bold text-(--accent)">
                <AnimatedCounter value={2} suffix="× 1st Prize" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-(--fg-muted)">
                CGPA
              </dt>
              <dd className="font-heading mt-0.5 text-lg font-bold text-(--accent-2)">
                <AnimatedCounter value={8.8} decimals={1} suffix=" / 10" />
              </dd>
            </div>
          </motion.dl>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a href="#missions" className="btn btn-primary">
              <span>Explore Missions</span>
              <ArrowDownRight size={16} aria-hidden />
            </a>
            <a href="#resume" className="btn">
              <FileText size={15} aria-hidden />
              <span>View Resume</span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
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
          </motion.div>
        </div>

        {/* Right column — Rotating 3D Spider-Verse Portrait Panel */}
        <HeroPortrait3D
          name={profile.name}
          portrait={portrait}
          shortSchool={profile.education.shortName}
        />
      </div>
    </section>
  );
}

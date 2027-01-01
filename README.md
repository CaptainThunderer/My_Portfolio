# EARTH-616 — Developer Portfolio

Personal developer portfolio for **Sai Phaneendhra Gaddam** (`CaptainThunderer`) — *AI Developer | Software Engineer | Data Science Undergraduate*.

> *"Building intelligent systems. Connecting ideas across the multiverse."*

## Highlights

- **Comic-Book-Inspired Professional Design** — Clean, recruiter-friendly layout enhanced with halftone textures, comic panels, action lines, and glitch display typography.
- **Six Signature Interactions**:
  1. Comic panels & halftone textures
  2. Cinematic parallax & GSAP ScrollTrigger reveals
  3. Spider-web cursor & click burst effects (disabled on touch & reduced-motion)
  4. Multiverse theme switcher (**EARTH-616** default, **EARTH-42**, **EARTH-1610**) with `localStorage` persistence and zero-flash pre-hydration script
  5. Glitch typography & transitions
  6. Interactive 3D tilt cards
- **Hybrid Dev-Verse Intro** — Multi-stage skippable intro (`Skip Intro` button + `Escape` key), respects `prefers-reduced-motion`, no fabricated loading percentage, zero hydration flash.
- **Full Section Architecture**: Intro → Navigation → Hero → Origin Story → Superpowers/Skills → Mission Archive → Project Detail Routes → Experience Timeline → Leadership & Awards → Certifications → Contact → Footer.
- **Verified Mission Archive**:
  - **MISSION 01 — NEUROVERSE** (Flagship, PyPI `v3.0.0`, distinct from Project Guardian Agent Skill `v1.2.1`)
  - **MISSION 02 — AI SUITE** (Flagship, JARVIS · FRIDAY · EDITH, 2× Hackathon First Prize)
  - **MISSION 03 — SMARTZERO**
  - **MISSION 04 — EVENTOS**
  - **MISSION 05 — RAILMIND AI** (Working prototype, in development)

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **UI**: React 19, Tailwind CSS v4, custom CSS design tokens
- **Fonts**: Space Grotesk, Inter, Bangers (`next/font/google`)
- **Animation**: GSAP + ScrollTrigger, Framer Motion
- **Icons**: Lucide React

## Project Structure

```text
src/
  app/
    api/contact/route.ts    # Contact API with validation, honeypot & rate-limiting
    projects/[slug]/page.tsx# Statically generated project detail pages
    globals.css             # Typography, utility classes, reduced-motion rules
    icon.svg                # Original web favicon
    layout.tsx              # Fonts, metadata, pre-hydration theme/intro script
    opengraph-image.tsx     # Dynamic Open Graph card
    page.tsx                # Main portfolio landing page
    robots.ts / sitemap.ts  # SEO routes
  components/
    achievements/           # Awards & Leadership
    certifications/         # Verified Certifications
    contact/                # Contact form & direct channels
    effects/                # ScrollReveal, Parallax, Tilt, WebCursor
    experience/             # Experience Timeline
    footer/                 # Site footer
    hero/                   # Hero identity, CTAs & portrait placeholder
    intro/                  # Skippable Dev-Verse Intro
    missions/               # Featured & archive project cards
    navigation/             # Responsive navbar + mobile drawer + theme switcher
    origin/                 # Origin story & education
    powers/                 # Categorized technical skills
    shared/                 # Section, ExternalLink, ProjectArtwork SVGs
  data/                     # Verified profile, projects, skills, experience, achievements
  hooks/                    # useGsap with automatic cleanup & reduced-motion guard
  lib/                      # themes, validation, email adapter placeholder
  providers/                # ThemeProvider (useSyncExternalStore)
  styles/                   # tokens.css for EARTH-616, EARTH-42, EARTH-1610
  types/                    # Strict TypeScript interfaces
public/
  images/                   # Drop actual portrait & project screenshots here
  resume/                   # Drop redacted public resume PDF here
```

## Local Setup

Requires **Node.js 20.9+**.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Configuration

See [`.env.example`](.env.example):

- `NEXT_PUBLIC_SITE_URL` — Public site origin for metadata, Open Graph, robots, and sitemap.
- `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `CONTACT_TO_EMAIL` — Reserved for configuring real email delivery in `src/lib/email.ts`.

> **Note**: Until `src/lib/email.ts` is wired to a provider, `POST /api/contact` honestly returns HTTP `501` and never pretends a message was sent.

## Validation & Build Commands

```bash
npm run typecheck   # next typegen && tsc --noEmit
npm run lint        # eslint .
npm run build       # Production build
npm start           # Run production server
```

## Contact

- **Email**: [phaneendhra2508@gmail.com](mailto:phaneendhra2508@gmail.com)
- **GitHub**: [github.com/CaptainThunderer](https://github.com/CaptainThunderer)
- **LinkedIn**: [linkedin.com/in/sai-phaneendhra-a209b1339](https://www.linkedin.com/in/sai-phaneendhra-a209b1339)

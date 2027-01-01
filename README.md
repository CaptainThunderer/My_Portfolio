# EARTH-616 — Developer Portfolio & Arcade

<p align="center">
  <strong>Sai Phaneendhra Gaddam</strong> · AI Developer | Software Engineer | Data Science Undergraduate
</p>

<p align="center">
  <em>"Building intelligent systems. Connecting ideas across the multiverse."</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-101116?style=flat-square&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-1676D2?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square" alt="GSAP ScrollTrigger" />
  <img src="https://img.shields.io/badge/Arcade-HTML5_Canvas-E52B43?style=flat-square" alt="HTML5 Canvas Arcade" />
</p>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Design Philosophy](#design-philosophy)
3. [Three-Universe Theme System](#three-universe-theme-system)
4. [Portfolio Sections & Features](#portfolio-sections--features)
5. [Animation & Interaction System](#animation--interaction-system)
6. [Interactive Portrait Reveal](#interactive-portrait-reveal)
7. [WEB-SLINGER: EARTH-616 Arcade](#web-slinger-earth-616-arcade)
8. [Project Archive](#project-archive)
9. [Technology Stack](#technology-stack)
10. [Project Architecture](#project-architecture)
11. [Installation & Local Setup](#installation--local-setup)
12. [Environment Configuration](#environment-configuration)
13. [Development & Build Commands](#development--build-commands)
14. [Accessibility, Responsive Design & Performance](#accessibility-responsive-design--performance)
15. [Contact](#contact)
16. [Credits & Attribution](#credits--attribution)
17. [License](#license)

---

## Project Overview

**EARTH-616** is a personal developer portfolio for **Sai Phaneendhra Gaddam** (`CaptainThunderer`) built with Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, and Framer Motion.

It pairs a recruiter-friendly professional engineering portfolio with a Spider-Verse-inspired visual identity, three switchable universe themes (including a dedicated light mode), an interactive cursor-following portrait reveal, and a standalone 16-bit pixel-art rooftop-swinging arcade game (**WEB-SLINGER: EARTH-616**).

---

## Design Philosophy

- **Professional credibility first**: Clear hierarchy, scannable sections, verified project details, and no clutter obstructing recruiter navigation.
- **Tasteful comic-book atmosphere**: Halftone dot textures, crisp panel borders, red/cyan chromatic offset shadows, and subtle action-word accents (`POOF!`, `THWACK!`).
- **Honest engineering**: No fabricated metrics, proficiency percentages, fake contact delivery messages, or unverified links.

---

## Three-Universe Theme System

Themes persist in `localStorage` and are applied before React hydration via an inline script to prevent theme flashes:

| Theme | Mode | Primary Palette | Highlights |
| :--- | :--- | :--- | :--- |
| **EARTH-616** *(default)* | Dark | Midnight Black `#101116` · Spider Red `#E52B43` · Electric Blue `#1676D2` | Classic Spider-Verse dark theme |
| **EARTH-42** | **Light Mode** | Warm Ivory `#F6F4EF` · Deep Charcoal `#14151B` · Spider Red `#D9263E` · Electric Blue `#1266BD` | Complete light design system with adapted cards, badges, inputs, and artwork blending |
| **EARTH-1610** | Dark | Deep Cosmic `#110B1F` · Spider Red `#E52B43` · Cosmic Purple `#9B5DE5` | High-contrast purple and crimson palette |

---

## Portfolio Sections & Features

1. **Welcome Intro** — Concise, skippable (`Skip Intro` + `Escape`) cinematic sequence (`WELCOME TO MY WORLD.` → `EARTH-616` → *"Every developer has a universe. This is mine."* → `Sai Phaneendhra Gaddam`). Session-gated; respects `prefers-reduced-motion`.
2. **Navigation** — Sticky header with synchronized universe badge (`616` / `42` / `1610`), scroll progress bar, desktop links, responsive mobile drawer, and keyboard-accessible theme switcher.
3. **Hero** — Display typography with hover text scramble, key metric counters (`v3.1.0`, `2× 1st Prize`, `8.8 / 10`), original rooftop cityscape backdrop, 3D portrait frame, and CTAs.
4. **Origin Story (`CH.01`)** — Academic background at SNIST (B.Tech CSE – Data Science, 2024–2028, CGPA 8.8/10), earlier education, and engineering philosophy.
5. **Superpowers (`CH.02`)** — Categorized technical skills with interactive **skill-to-project highlighting**.
6. **Mission Archive (`CH.03`)** — Filterable showcase (`All Missions`, `Flagship`, `AI & Data`, `Backend & Full-Stack`) with 3D tilt cards, custom theme-aware SVG architectural diagrams, and statically generated `/projects/[slug]` detail routes.
7. **Experience Timeline (`CH.04`)** — BUILDIT Technologies, South Central Railway, and Cognifyz Technologies.
8. **Leadership & Achievements (`CH.05`)** — RoboVeda '26 First Prize (`₹25,000`), Avinya '26 First Prize (`₹5,000`), SmartED, The Infinitix Club, Sreenidhi HackFest '26, and TechNidhi '26.
9. **Certifications (`CH.06`)** — Six credentials, including the verified Smart Interviews certificate.
10. **Resume (`CH.07`)** — Two distinct actions:
    - **`DOWNLOAD MY RESUME`**: Directly downloads `/resume/Sai_Phaneendhra_Gaddam_Resume.pdf` on desktop and mobile.
    - **`PRINT / SAVE PDF`**: Prints/saves the formatted on-page portfolio CV (with navigation, decorations, and interactive controls hidden via `@media print`).
11. **WEB-SLINGER Arcade (`/arcade`)** — Standalone pixel-art rooftop-swinging arcade game accessible directly from the navbar.
12. **Contact (`CH.08`)** — Validated form with honeypot, in-memory rate-limiting readiness, and server-side **Resend** email provider adapter. Returns HTTP `501` honestly when unconfigured.

---

## Animation & Interaction System

- **Ambient Web Canvas** (`WebBackgroundCanvas.tsx`) — Floating connected nodes with subtle mouse-responsive tethers; pauses automatically when the browser tab is hidden.
- **Web-Shooter Click Effects** (`WebShooterCanvas.tsx`) — Intertwined web strands, radial splats, and fleeting comic action words (`THWIP!`, `BAM!`, `ZAP!`, `SNAP!`, `POOF!`). Stops `requestAnimationFrame` when idle.
- **Custom Spider Cursor & Trail** (`WebCursor.tsx`) — Radial reticle + lagging dot that scales/rotates over interactive elements; disabled on touch devices and reduced-motion.
- **Hover Text Scramble** (`ScrambleText.tsx`) — Clean glyph-decode animation on Hero display heading and navbar logo.
- **Animated Counters** (`AnimatedCounter.tsx`) — Scroll-triggered numeric transitions for verified metrics.
- **Skill-to-Project Highlighting** (`SkillHighlightProvider.tsx`) — Clicking a skill tag highlights matching mission cards and dims non-matching ones.
- **GSAP + ScrollTrigger & 3D Tilt** (`ScrollEffects.tsx`, `Tilt.tsx`) — Scroll reveals, parallax layers, and pointer-tracked perspective tilt with glare.

---

## Interactive Portrait Reveal

The hero displays the real personal photograph (`/images/profile.portrait.jpg`) by default. Moving the cursor (or dragging by touch on mobile) across the portrait dynamically activates a soft-edged circular **CSS `radial-gradient` `mask-image`** driven via `requestAnimationFrame` (zero React state re-renders per pointer move), revealing the Spider-Man artwork layer only inside the cursor radius and smoothly restoring the photograph on exit.

---

## WEB-SLINGER: EARTH-616 Arcade

A standalone 2D side-scrolling 16-bit pixel-art arcade game built with pure **HTML5 Canvas, TypeScript, `requestAnimationFrame`, delta-time pendulum physics, and zero-dependency Web Audio synth SFX** — completely isolated from the main portfolio React loop.

### Web-Swinging Physics & Character Animations

- **Strict manual web-swinging**: Each press of `W` / click / touch fires **exactly one web** toward the best reachable overhead anchor (with `THWIP!` feedback) and **keeps that exact anchor** while held — never auto-switching or firing repeated webs. Releasing immediately detaches, preserves tangential momentum, and renders a recoil line (`SWING!`).
- **Mid-air & ground bombs**: Original pixel-art hazard bombs with animated sparking fuses spawn at multiple heights and explode with shockwave rings and ember particles.
- **Goblin Gliders**: Original flying enemies on mechanical gliders approach, swoop or hover, and retreat — colliding ends the run, while hitting them with web projectiles disables them (`KO! +100`).
- **Web-shooter combat**: Press `F` / `E` (or tap **Fire Web** on mobile) to shoot horizontal web projectiles with per-difficulty cooldowns (`0.25s` Easy / `0.36s` Medium / `0.48s` Hard) to disable Goblin Gliders or safely detonate bombs early (`BOOM! +50`).
- **8 distinct pixel-art hero states**: `idle`, `run` (2-frame stride), `jump`, `shoot`, `swing`, `fall`, `land` (squash crouch), and `hit` (collision recoil).
- **Visual polish**: Crisp circular pixel crescent moon, parallax New York-inspired skyline, lit rooftop windows, hovering hazard drones, water towers, AC units, barriers, and glowing Spider-Tokens.

### Difficulty Modes Comparison

Exact implemented values from [`src/game/config.ts`](src/game/config.ts):

| Feature | Easy (`FRIENDLY NEIGHBORHOOD`) | Medium (`WEB WARRIOR`, default) | Hard (`SPIDER-VERSE LEGEND`) |
| :--- | :--- | :--- | :--- |
| **Starting speed** | `240 px/s` | `320 px/s` | `410 px/s` |
| **Max speed** | `420 px/s` | `560 px/s` | `720 px/s` |
| **Speed ramp** | `+6 px/s²` | `+10 px/s²` | `+15 px/s²` |
| **Obstacle gap** | `350–500 px` | `265–410 px` | `215–335 px` |
| **Hitbox forgiveness** | `10 px` inset | `6 px` inset | `3 px` inset |
| **Token spawn chance** | `85%` (`25 pts`) | `65%` (`25 pts`) | `48%` (`30 pts`) |
| **Score multiplier** | `1×` | `1.5×` | `2.5×` |
| **Protector achievement** | `1,000 pts` | `2,000 pts` | `3,500 pts` |

### Controls & Mission Briefing

First-time players see the **HOW TO PLAY — WEB-SLINGER** mission briefing modal (reopenable anytime via the **How to Play** button or dismissed with `Escape`) before gameplay begins.

- **Desktop**: `Space` / `↑` Jump (double-jump supported) · `W` / Left Click (hold) Manual Web-Swing · `F` / `E` Fire Web Projectile · `A`/`D` (or `←`/`→`) Horizontal Nudge · `P` Pause / Resume · `R` Restart.
- **Mobile**: Dedicated **Hold Swing**, **Fire Web**, and **Jump** touch buttons during gameplay, plus Pause control in the HUD.

### Scoring, Persistence & Game Screens

- **Formula**: `floor((distance × 0.2 + token_bonus) × multiplier)`.
- **Personal bests**: Saved separately per difficulty in `localStorage` (`earth616-arcade-best-easy`, `earth616-arcade-best-medium`, `earth616-arcade-best-hard`); higher scores are never overwritten by lower ones.
- **Screens**:
  1. **Main Menu** — Title, animated cityscape background, 3 difficulty selector cards with saved bests, `Play`, controls guide, sound toggle, `Back to Portfolio`.
  2. **Gameplay HUD** — Live score, distance, Spider-Tokens, personal best, difficulty badge, Pause button.
  3. **Pause Overlay** — `Resume`, `Restart`, `Change Difficulty` (also triggers automatically on browser tab inactivity).
  4. **Game Over** — `THWIP! MISSION FAILED.`, final stats, **`EARTH-616 PROTECTOR UNLOCKED!`** achievement badge when the threshold is reached, `Retry`, `Change Difficulty`, `Back to Portfolio`.

---

## Project Archive

| Mission | Project | Status / Version | Links |
| :--- | :--- | :--- | :--- |
| **01** | **AI Suite** *(Featured)* | Active Development (`EDITH V3` in progress) · 2× 1st Prize | [Website](https://ai-suite-website-dusky.vercel.app/) |
| **02** | **NEUROVERSE** *(Featured)* | Core Product **`v3.1.0`** | [Python Library Branch](https://github.com/CaptainThunderer/NeuroVerse/tree/python-library) · [PyPI](https://pypi.org/project/neuroverse/) |
| **03** | **NEUROVERSE Project Guardian** *(Featured)* | Agent Skill **`v1.2.1`** *(separately versioned)* | [Agent Skill Branch](https://github.com/CaptainThunderer/NeuroVerse/tree/feature/project-guardian-agent-skill) |
| **04** | **SmartZero** | Live Preview | [Live Site](https://smart-zero-three.vercel.app) · [GitHub](https://github.com/CaptainThunderer/SmartZero) |
| **05** | **TruthLens AI** | Internship Project (BUILDIT) | [GitHub](https://github.com/CaptainThunderer/TruthLens_AI) |
| **06** | **SmartSync Inventory** | Completed | [GitHub](https://github.com/CaptainThunderer/SmartSync-Inventory) |
| **07** | **Global Sales Analytics** | Completed | [GitHub](https://github.com/CaptainThunderer/Global-sales-analysis) |
| **08** | **EVENTOS** | Collaborative Project (5 merged PRs) | [GitHub](https://github.com/CaptainThunderer/Eventos) |
| **09** | **RailMind AI** | Working Prototype (In Development) | — |

> **Version distinction**: **NEUROVERSE** core product (`v3.1.0`, `python-library` branch) and **NEUROVERSE Project Guardian** (`v1.2.1`, continuity schema `1.0`, `feature/project-guardian-agent-skill` branch) are maintained and versioned independently.

---

## Technology Stack

- **Framework**: Next.js `^16.5.3` (App Router, Turbopack)
- **UI**: React `^19.3.1`, Tailwind CSS `^4.3.5`, custom CSS design tokens
- **Language**: TypeScript `^5.9.3` (strict mode)
- **Animation**: GSAP `^3.15.1` (ScrollTrigger), Framer Motion `^15.1.0`
- **Icons**: Lucide React `^1.98.0` + inline SVG social icons
- **Fonts**: `Space Grotesk`, `Inter`, `Bangers` (`next/font/google`)
- **Arcade Game**: HTML5 Canvas 2D, delta-time physics, Web Audio API

---

## Project Architecture

```text
src/
├── app/
│   ├── api/contact/route.ts       # Validation, honeypot, rate limiter & Resend adapter
│   ├── arcade/page.tsx            # Dedicated WEB-SLINGER arcade route
│   ├── projects/[slug]/page.tsx   # Statically generated project briefing pages
│   ├── globals.css                # Typography, utility classes, print & reduced-motion rules
│   ├── icon.svg                   # Custom web favicon
│   ├── layout.tsx                 # Fonts, SEO metadata, pre-hydration theme/intro script
│   ├── opengraph-image.tsx        # Dynamic Open Graph card
│   ├── page.tsx                   # Main portfolio landing page
│   ├── robots.ts / sitemap.ts     # SEO routes
├── components/
│   ├── arcade/                    # WebSlingerGame UI cabinet & screens
│   ├── achievements/              # Awards & leadership
│   ├── certifications/            # Verified credentials
│   ├── contact/                   # Contact form & direct channels
│   ├── effects/                   # WebBackgroundCanvas, WebShooterCanvas, WebCursor, Tilt, ScrollEffects
│   ├── experience/                # Internship timeline
│   ├── footer/                    # Site footer
│   ├── hero/                      # Hero layout & cursor-following HeroPortrait3D
│   ├── intro/                     # Cinematic welcome sequence
│   ├── missions/                  # Filterable Mission Archive
│   ├── navigation/                # Navbar, theme switcher, mobile drawer & ScrollProgress
│   ├── origin/                    # Background & education
│   ├── powers/                    # Interactive skill tags
│   ├── resume/                    # Printable public CV preview
│   └── shared/                    # Section, ExternalLink, ProjectArtwork, ScrambleText, AnimatedCounter
├── data/                          # Verified profile, projects, skills, experience, achievements
├── game/                          # Isolated arcade engine (config, audio, sprites, engine)
├── hooks/                         # useGsap (cleanup & reduced-motion guard)
├── lib/                           # themes, validation, email (Resend adapter)
├── providers/                     # ThemeProvider & SkillHighlightProvider
├── styles/                        # tokens.css (EARTH-616, EARTH-42 light, EARTH-1610)
└── types/                         # Strict TypeScript interfaces
```

---

## Installation & Local Setup

Requires **Node.js 20.9+**.

```bash
git clone https://github.com/CaptainThunderer/My_Portfolio.git
cd My_Portfolio
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or [http://localhost:3000/arcade](http://localhost:3000/arcade) directly).

---

## Environment Configuration

Matches [`.env.example`](.env.example):

```env
# Public site origin (metadata, Open Graph, robots.txt, sitemap.xml)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Contact email delivery (server-side only — never prefix with NEXT_PUBLIC_)
EMAIL_PROVIDER=
EMAIL_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

Set `EMAIL_PROVIDER=resend`, `EMAIL_API_KEY`, and `CONTACT_TO_EMAIL` (with optional `CONTACT_FROM_EMAIL`) to enable live email delivery via Resend. When unset, `POST /api/contact` returns HTTP `501` honestly without faking success.

---

## Development & Build Commands

```bash
npm run dev         # Start local development server (http://localhost:3000)
npm run typecheck   # next typegen && tsc --noEmit
npm run lint        # eslint .
npm run build       # Production build
npm start           # Serve production build
```

---

## Accessibility, Responsive Design & Performance

- **Reduced motion**: Honors `prefers-reduced-motion` across intro, GSAP ScrollTrigger, canvas backgrounds, web-shooter, cursor, portrait reveal, and animated counters.
- **Touch devices**: Custom cursor and web-shooter click bursts disable automatically on coarse pointers; the arcade provides dedicated mobile touch buttons.
- **Keyboard support**: `Skip to content` link, visible `:focus-visible` outlines, `Escape` closes intro/menus/dropdowns, full keyboard gameplay controls.
- **Zero idle loops**: `WebShooterCanvas` stops `requestAnimationFrame` when inactive; `WebBackgroundCanvas` and `WebSlingerEngine` pause automatically when the browser tab is hidden.
- **Responsive**: Verified with zero horizontal overflow at Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`).

---

## Contact

- **Email**: [phaneendhra2508@gmail.com](mailto:phaneendhra2508@gmail.com)
- **GitHub**: [github.com/CaptainThunderer](https://github.com/CaptainThunderer)
- **LinkedIn**: [linkedin.com/in/sai-phaneendhra-a209b1339](https://www.linkedin.com/in/sai-phaneendhra-a209b1339)

---

## Credits & Attribution

- Designed and engineered for **Sai Phaneendhra Gaddam** (`EARTH-616`).
- All arcade sprites, obstacles, Spider-Tokens, and project architectural SVG visuals are original procedural assets.
- Motion and interaction concepts inspired by comic-book portfolio design patterns; no third-party site source code or copyrighted commercial sprites are copied.

---

## License

This project is maintained privately for personal portfolio use unless a separate license file is added by the repository owner.

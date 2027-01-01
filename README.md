# EARTH-616 — Developer Portfolio

Personal developer portfolio for **Sai Phaneendhra Gaddam** (`CaptainThunderer`) — *AI Developer | Software Engineer | Data Science Undergraduate*.

> *"Building intelligent systems. Connecting ideas across the multiverse."*

## Highlights

- **Spider-Verse-Inspired Professional Hero** — Rotating 3D portrait panel with layered red/cyan comic frames, masking tape accents, speech bubble, key metrics strip, and dual chromatic lighting.
- **Six Signature Interactions**:
  1. Comic panels & halftone textures
  2. Cinematic parallax & GSAP ScrollTrigger reveals + reading scroll progress bar
  3. Spider-web cursor & click burst effects (disabled on touch & reduced-motion)
  4. Multiverse theme switcher (**EARTH-616** default, **EARTH-42**, **EARTH-1610**) with `localStorage` persistence and zero-flash pre-hydration script
  5. Glitch display typography & transitions
  6. Interactive 3D tilt cards with dynamic specular glare
- **Hybrid Dev-Verse Intro** — Multi-stage skippable intro (`Skip Intro` button + `Escape` key), respects `prefers-reduced-motion`, zero hydration flash.
- **Filterable Mission Archive (9 Verified Projects)**:
  - **MISSION 01 — AI SUITE** (Flagship, JARVIS · FRIDAY · EDITH, 2× Hackathon First Prize)
  - **MISSION 02 — NEUROVERSE** (Flagship, Core `v3.1.0`, `python-library` branch)
  - **MISSION 03 — NEUROVERSE PROJECT GUARDIAN** (Flagship, Agent Skill `v1.2.1`, `feature/project-guardian-agent-skill` branch)
  - **MISSION 04 — SMARTZERO** (AI-powered interactive DSA learning platform)
  - **MISSION 05 — TRUTHLENS AI** (Multi-input fake news detection, BUILDIT internship)
  - **MISSION 06 — SMARTSYNC INVENTORY** (Real-time multi-store inventory & demand forecasting)
  - **MISSION 07 — GLOBAL SALES ANALYTICS** (Streamlit BI dashboard & EMA forecasting)
  - **MISSION 08 — EVENTOS** (Collaborative Flutter + Serverpod 4 event recovery platform)
  - **MISSION 09 — RAILMIND AI** (Working prototype, in development)
- **Dedicated Resume Section** — Redacted public CV preview with working `Print / Save PDF` support and direct download for `/resume/Sai_Phaneendhra_Gaddam_Resume.pdf`.
- **Server-Side Contact Integration** — Validation, honeypot, in-memory rate-limiting readiness, and real **Resend** email provider adapter (`src/lib/email.ts`). Honestly returns HTTP `501` until credentials are configured.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **UI**: React 19, Tailwind CSS v4, custom CSS design tokens
- **Fonts**: Space Grotesk, Inter, Bangers (`next/font/google`)
- **Animation**: GSAP + ScrollTrigger, Framer Motion
- **Icons**: Lucide React + custom inline brand SVGs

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

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EMAIL_PROVIDER=resend
EMAIL_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

> Never prefix email credentials with `NEXT_PUBLIC_`. Until `EMAIL_PROVIDER`, `EMAIL_API_KEY`, and `CONTACT_TO_EMAIL` are set, `POST /api/contact` returns HTTP `501` and never pretends a message was sent.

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

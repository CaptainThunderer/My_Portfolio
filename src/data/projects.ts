import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "neuroverse",
    missionCode: "MISSION 01",
    title: "NEUROVERSE",
    subtitle: "Offline-First Repository Intelligence Library",
    category: "Developer Tooling & Code Intelligence",
    featured: true,
    description:
      "Published open-source Python repository-analysis library on PyPI. Performs offline-first, read-only static analysis, dependency graph mapping, cycle detection, and interactive 3D architecture exploration.",
    longDescription:
      "NEUROVERSE is an open-source, offline-first, AI-free repository intelligence library that inspects codebases without ever executing scanned code. Combining Python AST parsing and Tree-sitter across Python and JavaScript/TypeScript, it computes dependency graphs, detects circular dependencies via Tarjan SCC, surfaces unused code and complexity hotspots, catches API mismatches, and traces change impact through both a CLI and Python API.",
    highlights: [
      "Offline-first, read-only repository analysis — never executes scanned code",
      "Python AST and Tree-sitter parsing for Python, JavaScript, and TypeScript",
      "Dependency graph construction with cycle detection using Tarjan SCC",
      "Unused-code detection, complexity hotspots, API mismatch & change-impact analysis",
      "Structured CLI (Typer + Rich), Python API, and JSON / Markdown reports",
      "Optional local/browser-based 3D repository architecture visualization",
      "Core v3.0.0 adds runtime observation foundation, trusted isolation provider contract & dynamic intelligence",
    ],
    architecture: [
      "Static Ingestion Layer: Read-only repository scanner supporting Python AST and Tree-sitter grammars with zero code execution.",
      "Graph & Analysis Engine: Builds module/symbol dependency graphs, executes Tarjan SCC cycle detection, flags dead code, complexity hotspots, and API mismatches.",
      "Runtime Observation & Isolation (v3.0.0): Additive JSONL trace schema with pre-persistence secret redaction, Windows-native isolation adapter contract, and static/runtime correlation.",
      "Reporting & Visualization: Emits Pydantic-validated JSON/Markdown reports via Typer + Rich CLI, Python API, and optional local 3D browser explorer.",
    ],
    stack: ["Python", "Tree-sitter", "Pydantic", "Typer", "Rich", "FastAPI"],
    thumbnail: null,
    artworkVariant: "neuroverse",
    problem:
      "Modern codebases grow opaque quickly. Developers need to understand dependencies, circular imports, dead code, and change-impact blast radius without sending private source code to external services or risking untrusted code execution.",
    solution:
      "Built an offline-first, deterministic static analysis library published on PyPI that safely parses multi-language repositories, builds actionable dependency intelligence, generates clean reports, and offers optional 3D architecture exploration. Separately versioned Project Guardian Agent Skill (v1.2.1) extends continuity workflows for AI coding agents without modifying core library versioning.",
    status: "Released on PyPI (Core v3.0.0)",
    statusTone: "released",
    versionNote:
      "NEUROVERSE Core v3.0.0 (Dec 2026) · Project Guardian Agent Skill v1.2.1 is versioned separately.",
    role: "Creator & Maintainer",
    githubUrl: "https://github.com/CaptainThunderer/NeuroVerse",
    demoUrl: "https://pypi.org/project/neuroverse/",
    extraLinks: [
      { label: "PyPI Package", href: "https://pypi.org/project/neuroverse/", kind: "pypi" },
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/NeuroVerse", kind: "github" },
    ],
  },
  {
    slug: "ai-suite",
    missionCode: "MISSION 02",
    title: "AI SUITE",
    subtitle: "Unified Windows Desktop AI Ecosystem",
    category: "Desktop AI & Multi-Agent Ecosystem",
    featured: true,
    description:
      "Integrated Windows desktop AI ecosystem unifying JARVIS (voice/vision personal assistant), FRIDAY (AI-powered IDE), and EDITH (system & security intelligence) — winner of two hackathon first prizes.",
    longDescription:
      "AI Suite is designed as a single cohesive desktop ecosystem rather than disconnected utilities. JARVIS handles natural voice and text interaction with camera vision, face recognition, and local/online model routing. FRIDAY provides an AI-powered IDE with project explorer, integrated terminal, and coding assistance for explanation, refactoring, and debugging. EDITH delivers system and security intelligence including storage, network, and battery views, Defender scans, and cleanup tools.",
    highlights: [
      "JARVIS — Personal assistant with voice, text, camera vision, face recognition, and local/online models",
      "FRIDAY — AI-powered IDE with project explorer, terminal, code explanation, refactoring & debugging",
      "EDITH — System & security intelligence (storage, network, battery, Defender scans, cleanup; V3 in progress)",
      "Unified desktop orchestration combining local inference (Ollama, Vosk, ONNX) and online capabilities",
    ],
    architecture: [
      "Desktop Shell: PySide6-based modular interface unifying JARVIS, FRIDAY, and EDITH into a single cohesive workflow.",
      "Perception & Speech Pipeline: OpenCV, ONNX, and PyTorch for vision/face recognition paired with offline Vosk speech recognition.",
      "Model & Service Layer: FastAPI backend services coordinating local Ollama models with optional online AI providers.",
      "System Intelligence (EDITH): Windows telemetry monitoring for storage, network, battery, Defender scans, and maintenance utilities (V3 in progress).",
    ],
    stack: ["Python", "PySide6", "OpenCV", "ONNX", "PyTorch", "Ollama", "Vosk", "FastAPI"],
    thumbnail: null,
    artworkVariant: "ai-suite",
    problem:
      "AI assistants, coding environments, and system diagnostics typically live in isolated apps with fragmented context, forcing developers to switch tools constantly and rely exclusively on cloud APIs.",
    solution:
      "Engineered an integrated Windows desktop AI suite combining personal assistance (JARVIS), AI-assisted development (FRIDAY), and system/security visibility (EDITH) under one architecture with local-first flexibility.",
    status: "Active Development (EDITH V3 in progress)",
    statusTone: "active",
    versionNote: "Source repositories are private; public overview is available on the AI Suite website.",
    role: "Creator & Lead Developer",
    recognition: [
      "First Prize — RoboVeda '26 (₹25,000)",
      "First Prize — Avinya '26 (₹5,000)",
    ],
    githubUrl: null,
    demoUrl: "https://ai-suite-website-dusky.vercel.app/",
    extraLinks: [
      { label: "Official Website", href: "https://ai-suite-website-dusky.vercel.app/", kind: "website" },
    ],
  },
  {
    slug: "smartzero",
    missionCode: "MISSION 03",
    title: "SMARTZERO",
    subtitle: "Technical Competition & Interactive Learning Platform",
    category: "Full-Stack Web & Backend Platform",
    featured: false,
    description:
      "Technical competition platform developed for Hackwave 2.0, contributing complete backend development for coding, SQL, and MCQ assessments, automated evaluation, and leaderboards.",
    longDescription:
      "For Hackwave 2.0, I owned the complete backend development for SmartZero's technical competition platform — powering coding, SQL, and MCQ assessments, automated evaluation pipelines, and real-time leaderboards on top of Supabase, PostgreSQL, and Docker. Note: the public CaptainThunderer/SmartZero repository on GitHub currently documents an AI-powered interactive DSA learning platform.",
    highlights: [
      "Complete backend development for coding, SQL, and MCQ assessments (Hackwave 2.0)",
      "Automated evaluation workflows and live competition leaderboards",
      "Relational data modeling and persistence with Supabase and PostgreSQL",
      "Containerized execution and environment parity with Docker",
    ],
    architecture: [
      "Application Layer: Next.js, React, and TypeScript frontend integrated with Node.js API services.",
      "Assessment Engine: Handles structured coding, SQL, and MCQ submissions with automated grading workflows.",
      "Data & Ranking Layer: Supabase and PostgreSQL storing submissions, evaluation results, and leaderboard rankings.",
      "Deployment & Isolation: Docker-supported environment for repeatable backend services.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Docker"],
    thumbnail: null,
    artworkVariant: "smartzero",
    problem:
      "Running multi-format technical competitions requires reliable assessment handling, accurate grading across coding/SQL/MCQ tracks, and responsive leaderboards under concurrent submissions.",
    solution:
      "Architected and delivered the backend system supporting structured assessments, automated evaluation pipelines, and accurate leaderboard updates using Node.js, Supabase, PostgreSQL, and Docker.",
    status: "Completed (Hackwave 2.0)",
    statusTone: "completed",
    role: "Backend Developer (Hackwave 2.0)",
    githubUrl: "https://github.com/CaptainThunderer/SmartZero",
    demoUrl: "https://smart-zero-three.vercel.app",
    extraLinks: [
      { label: "Live Site", href: "https://smart-zero-three.vercel.app", kind: "demo" },
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/SmartZero", kind: "github" },
    ],
  },
  {
    slug: "eventos",
    missionCode: "MISSION 04",
    title: "EVENTOS",
    subtitle: "Constraint-Aware Event Recovery Platform",
    category: "Collaborative Mobile & Backend System",
    featured: false,
    description:
      "Collaborative event recovery platform built during Yugmora Hackathon at CMR Technical Campus for constraint-aware scheduling, incident management, organization coordination, and adaptive replanning.",
    longDescription:
      "EVENTOS is a multi-user Flutter and Serverpod application for organizing and safely recovering time-slotted events when real-world disruptions occur. Instead of overwriting confirmed schedules through ad-hoc chats, it separates live disruptions, conflict observations, proposed recovery drafts, and committed schedules inside atomic PostgreSQL transactions.",
    highlights: [
      "Constraint-aware scheduling with locked slots, prerequisites, and protection windows",
      "Live incident reporting and structured conflict observation workflows",
      "Organization management with private invitations and role-scoped dashboards",
      "Adaptive replanning with explicit acknowledgments and atomic PostgreSQL commits",
      "Collaborative project: contributed documentation, analyzer lint fixes, and integration work via 5 merged PRs",
    ],
    architecture: [
      "Client Layer: Cross-platform Flutter & Dart app with role-scoped Organizer and Staff dashboards.",
      "Backend Layer: Serverpod 4 typed endpoints enforcing scheduling policies and recovery workflows.",
      "Persistence: Atomic PostgreSQL transactions ensuring committed schedules remain consistent.",
      "Automation: Optional decoupled n8n webhook integrations keeping core rules deterministic.",
    ],
    stack: ["Flutter", "Dart", "Serverpod 4", "PostgreSQL", "n8n"],
    thumbnail: null,
    artworkVariant: "eventos",
    problem:
      "When rooms become unavailable, speakers have conflicts, or tasks run late during live events, ad-hoc spreadsheet edits break dependencies and overwrite confirmed slots without participant consent.",
    solution:
      "Implemented a structured recovery workflow separating incident reports from official schedules, generating feasible recovery drafts, collecting explicit acknowledgments, and committing revisions atomically.",
    status: "Collaborative Hackathon Project",
    statusTone: "active",
    versionNote: "Created by gorgeousChampion; contributed 5 merged PRs (docs, lint fixes & integration).",
    role: "Co-developer / Contributor (Yugmora Hackathon)",
    githubUrl: "https://github.com/CaptainThunderer/Eventos",
    demoUrl: null,
    extraLinks: [
      { label: "GitHub Repo (Fork)", href: "https://github.com/CaptainThunderer/Eventos", kind: "github" },
    ],
  },
  {
    slug: "railmind-ai",
    missionCode: "MISSION 05",
    title: "RAILMIND AI",
    subtitle: "AI-Assisted Railway Operations Prototype",
    category: "Backend Engineering & Operations Tech",
    featured: false,
    description:
      "AI-assisted railway operations platform prototype focused on structured backend services using FastAPI, SQLAlchemy, and PostgreSQL. Currently under active development.",
    longDescription:
      "RailMind AI is an early-stage backend-driven prototype exploring AI-assisted workflows for railway operations. My focus is developing clean, maintainable APIs, ORM models, and relational persistence using Python, FastAPI, SQLAlchemy, and PostgreSQL. It is a working prototype that remains under development and requires further refinement.",
    highlights: [
      "Structured REST API foundation built with Python and FastAPI",
      "Relational schema and ORM modeling via SQLAlchemy and PostgreSQL",
      "Working prototype actively undergoing architectural refinement",
    ],
    architecture: [
      "API Layer: FastAPI service exposing typed endpoints for operational workflows.",
      "ORM & Data Layer: SQLAlchemy models backed by PostgreSQL for structured operational records.",
      "Status Scope: Prototype stage — actively being iterated before production hardening.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL"],
    thumbnail: null,
    artworkVariant: "railmind",
    problem:
      "Railway operations involve tightly coupled data streams and coordination workflows that benefit from structured backend APIs and AI-assisted operational insights.",
    solution:
      "Building a modular FastAPI, SQLAlchemy, and PostgreSQL backend foundation to support iterative experimentation with AI-assisted railway operations workflows.",
    status: "Working Prototype (In Development)",
    statusTone: "prototype",
    versionNote: "Working prototype — still under development and not a completed production system.",
    role: "Backend Developer",
    githubUrl: null,
    demoUrl: null,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);

import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ai-suite",
    missionCode: "MISSION 01",
    title: "AI SUITE",
    subtitle: "Unified Windows Desktop AI Ecosystem",
    category: "Desktop AI & Multi-Agent Ecosystem",
    filterGroup: "flagship",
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
    slug: "neuroverse",
    missionCode: "MISSION 02",
    title: "NEUROVERSE",
    subtitle: "Offline-First Repository Intelligence Library",
    category: "Developer Tooling & Code Intelligence",
    filterGroup: "flagship",
    featured: true,
    description:
      "Offline-first Python library and CLI for read-only static code analysis, dependency mapping, multi-language codebase understanding, and interactive 3D repository exploration.",
    longDescription:
      "NEUROVERSE is an offline-first, AI-free Software Engineering Intelligence Platform (Python library, CLI, and optional 3D architecture visualization). It performs read-only static analysis without executing scanned code, builds dependency graphs across multi-language repositories, detects circular imports via Tarjan SCC, analyzes complexity hotspots and API mismatches, and traces change impact.",
    highlights: [
      "Offline-first, read-only static code analysis — never executes scanned code",
      "Dependency graph construction and cycle detection via Tarjan SCC",
      "Multi-language codebase understanding (Python AST and Tree-sitter)",
      "Interactive 3D repository exploration powered by an optional local web viewer",
      "Unused-code detection, complexity hotspots, API mismatch & change-impact analysis",
      "Python library API and structured CLI experience (JSON / Markdown reports)",
    ],
    architecture: [
      "Static Ingestion Layer: Read-only repository scanner supporting Python AST and Tree-sitter grammars with zero code execution.",
      "Graph & Analysis Engine: Builds module/symbol dependency graphs, executes Tarjan SCC cycle detection, flags dead code, complexity hotspots, and API mismatches.",
      "CLI & Reporting: Pydantic-validated JSON/Markdown reports exposed via Typer + Rich CLI and Python API.",
      "Interactive 3D Viewer: Optional local TypeScript/Vite browser visualization for exploring repository architecture.",
    ],
    stack: ["Python", "TypeScript", "Vite", "Tree-sitter", "Pydantic", "Typer", "Rich", "FastAPI"],
    thumbnail: null,
    artworkVariant: "neuroverse",
    problem:
      "Modern codebases grow opaque quickly. Developers need to understand dependencies, circular imports, dead code, and change-impact blast radius without sending private source code to external services or risking untrusted code execution.",
    solution:
      "Built an offline-first, deterministic static analysis library and CLI published on PyPI that safely parses multi-language repositories, generates actionable intelligence reports, and provides optional 3D architecture exploration.",
    status: "Core Product v3.1.0",
    statusTone: "released",
    versionNote: "NEUROVERSE core product: v3.1.0 (python-library branch). Project Guardian Agent Skill is maintained as a separate project.",
    role: "Creator & Maintainer",
    githubUrl: "https://github.com/CaptainThunderer/NeuroVerse/tree/python-library",
    demoUrl: "https://pypi.org/project/neuroverse/",
    extraLinks: [
      {
        label: "Explore NEUROVERSE",
        href: "https://github.com/CaptainThunderer/NeuroVerse/tree/python-library",
        kind: "github",
      },
      {
        label: "PyPI Package",
        href: "https://pypi.org/project/neuroverse/",
        kind: "pypi",
      },
    ],
  },
  {
    slug: "neuroverse-project-guardian",
    missionCode: "MISSION 03",
    title: "NEUROVERSE PROJECT GUARDIAN",
    subtitle: "Portable Agent Skill for Context & Continuity",
    category: "AI Agent Tooling & Workflow Governance",
    filterGroup: "flagship",
    featured: true,
    description:
      "Zero-dependency Agent Skill designed to preserve engineering context, maintain cross-session continuity, track architectural decisions, and prevent knowledge and version drift.",
    longDescription:
      "NEUROVERSE Project Guardian is a standalone, separately versioned Agent Skill built on the Agent Skills specification using Python 3.11+ standard library only. It equips AI coding agent workflows with persistent project context (`NEUROVERSE.md`), revision-checked continuity checkpoints under `.neuroverse/guardian/`, an append-only decision ledger with cycle and transition validation, milestone tracking, safe Git governance, and version/release awareness across long-running development sessions.",
    highlights: [
      "Persistent project context (`NEUROVERSE.md`) and scope boundary tracking",
      "Cross-agent continuity via revision-checked checkpoints under `.neuroverse/guardian/`",
      "Append-only engineering decision ledger with cycle and transition validation",
      "Milestone, unfinished-work, and version/release drift awareness",
      "Structured project documentation and recovery without full-repo rescans",
      "Portable, zero-dependency Python 3.11+ stdlib implementation following the Agent Skills specification",
    ],
    architecture: [
      "Continuity Schema (v1.0): Revision-checked checkpoint capsules persisted locally under `.neuroverse/guardian/` for clean session handoffs.",
      "Context & Decision Layer: Minimal `NEUROVERSE.md` state record paired with an append-only decision ledger validated against cycles and invalid transitions.",
      "Governance & Safety: Safe Git governance guardrails and version-identity checks keeping the skill decoupled from NEUROVERSE core releases.",
    ],
    stack: ["Python 3.11+ stdlib", "Agent Skills Spec", "Markdown", "JSON Schema", "Git"],
    thumbnail: null,
    artworkVariant: "project-guardian",
    problem:
      "Long-running AI-assisted engineering workflows frequently lose architectural rationale, drift from agreed scope or version identities, and force full-repository rescans whenever a new agent session starts.",
    solution:
      "Built a portable, zero-dependency Agent Skill that stores structured, revision-checked checkpoints, an append-only decision ledger, and explicit continuity metadata right inside the workspace.",
    status: "Agent Skill v1.2.1",
    statusTone: "released",
    versionNote:
      "Project Guardian Agent Skill v1.2.1 (continuity schema 1.0) is versioned independently of the NEUROVERSE core product (v3.1.0).",
    role: "Creator & Maintainer",
    githubUrl: "https://github.com/CaptainThunderer/NeuroVerse/tree/feature/project-guardian-agent-skill",
    demoUrl: null,
    extraLinks: [
      {
        label: "Explore Project Guardian",
        href: "https://github.com/CaptainThunderer/NeuroVerse/tree/feature/project-guardian-agent-skill",
        kind: "github",
      },
    ],
  },
  {
    slug: "smartzero",
    missionCode: "MISSION 04",
    title: "SMARTZERO",
    subtitle: "AI-Powered Interactive DSA Learning Platform",
    category: "AI Education & Full-Stack Web",
    filterGroup: "fullstack",
    featured: false,
    description:
      "Interactive AI-powered DSA teacher that converts coding problems and algorithms into deterministic, step-by-step visual lessons on an Excalidraw semantic canvas.",
    longDescription:
      "SmartZero bridges AI reasoning with deterministic CS pedagogy. It converts algorithms into discrete step-by-step visual state transitions rendered on an Excalidraw whiteboard, synchronizing multi-language code (JavaScript, Python, C++), live variables, comprehension checkpoints, and optional server-side neural voice narration (Edge-TTS).",
    highlights: [
      "Interactive semantic whiteboard powered by Excalidraw for arrays, trees, graphs, stacks & queues",
      "Deterministic DSA engine separating AI intent from mathematical coordinate/state calculation",
      "Synchronized multi-language code lines (JS, Python, C++) and live variable tracking",
      "42 specialized problem solvers with prediction checkpoints and misconception diagnostics",
      "Optional server-side neural voice narration using Node.js Edge-TTS",
    ],
    architecture: [
      "AI Teaching Layer: Understands problem statements, identifies algorithmic patterns, and produces a Semantic Visual DSL plan.",
      "Deterministic Engine: Computes exact geometry and discrete state mutations so visual steps stay reproducible.",
      "Synchronized Client: Multi-workspace UI binding Excalidraw canvas, code line highlights, state panel, and optional Edge-TTS audio.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Excalidraw", "Edge-TTS"],
    thumbnail: null,
    artworkVariant: "smartzero",
    problem:
      "Reading static textbook diagrams or freeform LLM explanations makes it hard for learners to follow exact pointer movements, state mutations, and next-step invariants.",
    solution:
      "Built an architecture where AI decides WHAT to teach while a deterministic engine decides HOW to render it step-by-step across canvas, code, and live memory state.",
    status: "Live Preview",
    statusTone: "released",
    role: "Creator & Developer",
    githubUrl: "https://github.com/CaptainThunderer/SmartZero",
    demoUrl: "https://smart-zero-three.vercel.app",
    extraLinks: [
      { label: "Live Site", href: "https://smart-zero-three.vercel.app", kind: "demo" },
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/SmartZero", kind: "github" },
    ],
  },
  {
    slug: "truthlens-ai",
    missionCode: "MISSION 05",
    title: "TRUTHLENS AI",
    subtitle: "Multi-Input Fake News Detection & Verification",
    category: "Applied NLP & Machine Learning",
    filterGroup: "ai-data",
    featured: false,
    description:
      "Multi-input fake news detection platform accepting text, URLs, PDFs, images (OCR), and CSV bulk uploads with TF-IDF classification, credibility scoring, and analytics dashboard.",
    longDescription:
      "Built as an AI/ML internship project during my time at BUILDIT Technologies, TruthLens AI extracts text from manual input, web URLs (newspaper3k + BeautifulSoup), PDFs (PyMuPDF), images (EasyOCR + OpenCV), and CSV bulk uploads. It runs NLP preprocessing and a TF-IDF pipeline across Logistic Regression, Naive Bayes, SVM, and optional Random Forest models to output classification confidence, suspicious keyword highlights, and a credibility score (0–100).",
    highlights: [
      "Multi-input ingestion: text, URL scraping, PDF extraction, image OCR & CSV bulk uploads",
      "TF-IDF ML pipeline comparing Logistic Regression, Naive Bayes, SVM, and Random Forest",
      "Credibility scoring (0–100) and suspicious keyword highlighting",
      "Local JSON history store with search, filtering, and model metric charts",
    ],
    architecture: [
      "Extraction Layer: Unified parsers for raw text, URLs (newspaper3k/BeautifulSoup), PDFs (PyMuPDF), and OCR images (EasyOCR/OpenCV).",
      "NLP & ML Engine: Text cleaning and TF-IDF vectorization feeding Scikit-learn classifiers (trained artifacts generated locally).",
      "API & UI: FastAPI backend with Swagger docs paired with a React + Vite + Tailwind analytics dashboard.",
    ],
    stack: ["Python", "FastAPI", "Scikit-learn", "EasyOCR", "OpenCV", "PyMuPDF", "React", "Tailwind CSS"],
    thumbnail: null,
    artworkVariant: "truthlens",
    problem:
      "Misleading articles spread across text posts, news links, scanned documents, and screenshots, making single-format verification tools impractical for day-to-day checks.",
    solution:
      "Created a multi-input verification pipeline unifying document extraction, OCR, NLP classification, and credibility scoring inside an approachable FastAPI and React dashboard.",
    status: "Internship Project",
    statusTone: "completed",
    role: "Creator (AI/ML Intern — BUILDIT)",
    githubUrl: "https://github.com/CaptainThunderer/TruthLens_AI",
    demoUrl: null,
    extraLinks: [
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/TruthLens_AI", kind: "github" },
    ],
  },
  {
    slug: "smartsync-inventory",
    missionCode: "MISSION 06",
    title: "SMARTSYNC INVENTORY",
    subtitle: "Real-Time Multi-Store Inventory & Forecasting",
    category: "Full-Stack & Real-Time Data Systems",
    filterGroup: "fullstack",
    featured: false,
    description:
      "Full-stack multi-store inventory management system with real-time Supabase updates, event logging, atomic non-negative stock constraints, and moving-average demand forecasting.",
    longDescription:
      "SmartSync Inventory combines a FastAPI backend, React + Tailwind CSS frontend, and Supabase (PostgreSQL) real-time subscriptions to keep multi-store inventory synchronized across devices. Every stock adjustment logs to inventory_events while PostgreSQL constraints prevent overselling, paired with moving-average demand prediction and LOW/MEDIUM/HIGH risk levels.",
    highlights: [
      "Multi-store inventory management with real-time Supabase postgres_changes sync",
      "Complete event logging for every stock change (inventory_events)",
      "Atomic PostgreSQL stock updates guarded against overselling",
      "Moving-average demand forecasting with LOW / MEDIUM / HIGH risk levels",
    ],
    architecture: [
      "Frontend Client: React + Tailwind CSS responsive dashboard subscribing to live Supabase updates.",
      "Backend API: FastAPI service with Pydantic validation and moving-average demand predictor.",
      "Database Layer: Supabase PostgreSQL schema with atomic checks and immutable stock event logs.",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "React", "Tailwind CSS", "Supabase", "PostgreSQL"],
    thumbnail: null,
    artworkVariant: "smartsync",
    problem:
      "Multi-store operations struggle with stale stock counts, overselling during concurrent updates, and reactive restocking decisions.",
    solution:
      "Delivered a real-time inventory system backed by atomic PostgreSQL constraints, full event auditing, and lightweight moving-average demand risk classification.",
    status: "Completed",
    statusTone: "completed",
    role: "Creator",
    githubUrl: "https://github.com/CaptainThunderer/SmartSync-Inventory",
    demoUrl: null,
    extraLinks: [
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/SmartSync-Inventory", kind: "github" },
    ],
  },
  {
    slug: "global-sales-analytics",
    missionCode: "MISSION 07",
    title: "GLOBAL SALES ANALYTICS",
    subtitle: "Interactive Sales Trends & EMA Forecasting Dashboard",
    category: "Data Science & Visualization",
    filterGroup: "ai-data",
    featured: false,
    description:
      "Interactive Streamlit data analytics dashboard analyzing historical sales (2020–2021) across countries and products with dynamic filtering, heatmaps, and EMA forecasting.",
    longDescription:
      "Global Sales Analytics Dashboard turns multi-region CSV sales datasets into an interactive exploration tool built with Streamlit, Pandas, NumPy, Matplotlib, and Seaborn. Users filter by country, product, and date range to inspect KPIs, monthly revenue trends, product comparisons, country-vs-product heatmaps, and Exponential Moving Average (EMA) sales forecasts.",
    highlights: [
      "Dynamic filtering by country, product, and date range",
      "Monthly sales trend visualization and product-wise comparisons",
      "Country vs. Product heatmap and detailed summary report tables",
      "Baseline sales forecasting using Exponential Moving Average (EMA)",
    ],
    architecture: [
      "Data Pipeline: Pandas & NumPy ingestion, cleaning, and multi-dimensional aggregation from CSV datasets.",
      "Visualization Layer: Matplotlib and Seaborn charts embedded inside an interactive Streamlit web UI.",
      "Forecasting Module: Exponential Moving Average (EMA) time-series projection over filtered sales history.",
    ],
    stack: ["Python", "Streamlit", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    thumbnail: null,
    artworkVariant: "sales-analytics",
    problem:
      "Raw multi-region sales spreadsheets obscure seasonal shifts, top-performing categories, and regional gaps without repeatable analytical views.",
    solution:
      "Built an interactive Streamlit dashboard combining dynamic filters, visual heatmaps, summary KPIs, and EMA-based forecasting in a single lightweight app.",
    status: "Completed",
    statusTone: "completed",
    role: "Creator",
    githubUrl: "https://github.com/CaptainThunderer/Global-sales-analysis",
    demoUrl: null,
    extraLinks: [
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/Global-sales-analysis", kind: "github" },
    ],
  },
  {
    slug: "eventos",
    missionCode: "MISSION 08",
    title: "EVENTOS",
    subtitle: "Constraint-Aware Event Recovery Platform",
    category: "Collaborative Mobile & Backend System",
    filterGroup: "fullstack",
    featured: false,
    description:
      "Collaborative event recovery platform built with Flutter, Serverpod 4, and PostgreSQL for constraint-aware scheduling, incident management, and atomic schedule recovery.",
    longDescription:
      "EVENTOS is a multi-user Flutter and Serverpod application for organizing and safely recovering time-slotted events when real-world disruptions occur. Instead of overwriting confirmed schedules through ad-hoc chats, it separates live disruptions, conflict observations, proposed recovery drafts, and committed schedules inside atomic PostgreSQL transactions.",
    highlights: [
      "Constraint-aware scheduling with locked slots, prerequisites, and protection windows",
      "Live incident reporting and structured conflict observation workflows",
      "Role-scoped Organizer and Staff dashboards with private invitations",
      "Deterministic recovery planning with explicit acknowledgments and atomic PostgreSQL commits",
      "Contributed documentation, analyzer lint fixes, and integration work via 5 merged PRs",
    ],
    architecture: [
      "Client Layer: Cross-platform Flutter & Dart app with role-scoped Organizer and Staff dashboards.",
      "Backend Layer: Serverpod 4 typed endpoints enforcing scheduling policies and recovery workflows.",
      "Persistence: Atomic PostgreSQL transactions ensuring committed schedules remain consistent.",
    ],
    stack: ["Flutter", "Dart", "Serverpod 4", "PostgreSQL", "n8n"],
    thumbnail: null,
    artworkVariant: "eventos",
    problem:
      "When rooms become unavailable or sessions run late during live events, ad-hoc spreadsheet edits break dependencies and overwrite confirmed slots without consent.",
    solution:
      "Implemented a structured recovery workflow separating incident reports from official schedules, generating feasible recovery drafts, collecting explicit acknowledgments, and committing revisions atomically.",
    status: "Collaborative Project",
    statusTone: "active",
    versionNote: "Created by gorgeousChampion; contributed 5 merged PRs (docs, lint fixes & integration).",
    role: "Co-developer / Contributor (Yugmora Hackathon)",
    githubUrl: "https://github.com/CaptainThunderer/Eventos",
    demoUrl: null,
    extraLinks: [
      { label: "GitHub Repo", href: "https://github.com/CaptainThunderer/Eventos", kind: "github" },
    ],
  },
  {
    slug: "railmind-ai",
    missionCode: "MISSION 09",
    title: "RAILMIND AI",
    subtitle: "AI-Assisted Railway Operations Prototype",
    category: "Backend Engineering & Operations Tech",
    filterGroup: "fullstack",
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

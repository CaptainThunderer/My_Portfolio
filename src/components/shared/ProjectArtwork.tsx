import type { ProjectArtworkVariant } from "@/types";

/**
 * Original abstract technical SVG visuals representing each project's domain.
 * Uses active theme CSS variables so artwork adapts seamlessly across EARTH-616, EARTH-42, and EARTH-1610.
 */
export function ProjectArtwork({
  variant,
  compact = false,
}: {
  variant: ProjectArtworkVariant;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-44" : "h-56 sm:h-64";

  return (
    <div
      aria-hidden
      className={`relative w-full overflow-hidden border-b-2 border-(--border) bg-(--bg) ${heightClass}`}
    >
      <div className="halftone-subtle absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 25%, var(--glow-2), transparent 55%), radial-gradient(circle at 20% 80%, var(--glow-1), transparent 55%)",
        }}
      />

      {variant === "neuroverse" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <g stroke="var(--accent-2)" strokeWidth="1.8" strokeOpacity="0.65">
            <line x1="120" y1="70" x2="255" y2="115" />
            <line x1="255" y1="115" x2="390" y2="65" />
            <line x1="255" y1="115" x2="345" y2="190" />
            <line x1="120" y1="70" x2="175" y2="195" />
            <line x1="175" y1="195" x2="345" y2="190" />
            <line x1="390" y1="65" x2="495" y2="130" />
            <line x1="345" y1="190" x2="495" y2="130" />
          </g>
          <path
            d="M255 115 L390 65 L345 190 Z"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            fill="color-mix(in srgb, var(--accent) 10%, transparent)"
          />
          {[
            { x: 120, y: 70, r: 16, c: "var(--fg)", label: "AST" },
            { x: 255, y: 115, r: 24, c: "var(--accent)", label: "SCC" },
            { x: 390, y: 65, r: 18, c: "var(--accent-2)", label: "CFG" },
            { x: 175, y: 195, r: 14, c: "var(--fg)", label: "TS" },
            { x: 345, y: 190, r: 17, c: "var(--accent-2)", label: "API" },
            { x: 495, y: 130, r: 19, c: "var(--fg)", label: "3D" },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r={n.r + 7} stroke={n.c} strokeOpacity="0.28" strokeWidth="1.5" />
              <circle cx={n.x} cy={n.y} r={n.r} fill="var(--bg-elevated)" stroke={n.c} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="var(--fg)" fontSize="10" fontWeight="700" fontFamily="monospace">
                {n.label}
              </text>
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            STATIC GRAPH // ZERO-EXECUTION // v3.1.0
          </text>
        </svg>
      )}

      {variant === "project-guardian" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {/* Timeline / continuity spine */}
          <line x1="64" y1="138" x2="536" y2="138" stroke="var(--accent-2)" strokeWidth="2.2" strokeDasharray="6 5" opacity="0.7" />
          {/* Left node: Context */}
          <rect x="64" y="102" width="118" height="72" fill="var(--bg-elevated)" stroke="var(--accent-2)" strokeWidth="2" />
          <text x="123" y="134" textAnchor="middle" fill="var(--fg)" fontSize="11" fontWeight="700" fontFamily="monospace">
            CONTEXT
          </text>
          <text x="123" y="154" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="monospace">
            NEUROVERSE.md
          </text>
          {/* Center hexagonal checkpoint capsule / shield */}
          <polygon
            points="300,66 364,102 364,174 300,210 236,174 236,102"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="3"
          />
          <polygon
            points="300,82 348,109 348,167 300,194 252,167 252,109"
            fill="color-mix(in srgb, var(--accent) 12%, transparent)"
            stroke="var(--accent-2)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x="300" y="133" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="800" fontFamily="monospace">
            GUARDIAN
          </text>
          <text x="300" y="152" textAnchor="middle" fill="var(--accent-2)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            CHECKPOINT
          </text>
          {/* Right node: Decisions */}
          <rect x="418" y="102" width="118" height="72" fill="var(--bg-elevated)" stroke="var(--fg)" strokeWidth="2" />
          <text x="477" y="134" textAnchor="middle" fill="var(--fg)" fontSize="11" fontWeight="700" fontFamily="monospace">
            LEDGER
          </text>
          <text x="477" y="154" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="monospace">
            DECISIONS
          </text>
          {/* Top memory dots */}
          {[190, 224, 376, 410].map((x, idx) => (
            <circle key={x} cx={x} cy={idx % 2 === 0 ? 78 : 196} r="4.5" fill={idx < 2 ? "var(--accent)" : "var(--accent-2)"} />
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            AGENT SKILL v1.2.1 // CONTINUITY SCHEMA 1.0
          </text>
        </svg>
      )}

      {variant === "ai-suite" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <g stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 5" opacity="0.7">
            <line x1="125" y1="138" x2="300" y2="138" />
            <line x1="300" y1="138" x2="475" y2="138" />
          </g>
          <circle cx="300" cy="138" r="78" stroke="var(--accent)" strokeWidth="1.4" strokeOpacity="0.35" strokeDasharray="8 6" />
          {[
            { x: 55, title: "JARVIS", sub: "VOICE · VISION", color: "var(--accent)" },
            { x: 230, title: "FRIDAY", sub: "AI IDE · CODE", color: "var(--accent-2)" },
            { x: 405, title: "EDITH", sub: "SYS · SECURITY", color: "var(--fg)" },
          ].map((m) => (
            <g key={m.title}>
              <rect x={m.x} y="88" width="140" height="100" fill="var(--bg-elevated)" stroke={m.color} strokeWidth="2.5" />
              <rect x={m.x} y="88" width="140" height="8" fill={m.color} />
              <text x={m.x + 70} y="136" textAnchor="middle" fill="var(--fg)" fontSize="20" fontWeight="800" fontFamily="sans-serif" letterSpacing="2">
                {m.title}
              </text>
              <text x={m.x + 70} y="160" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="monospace" letterSpacing="1.4">
                {m.sub}
              </text>
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            UNIFIED DESKTOP ECOSYSTEM // 2× FIRST PRIZE
          </text>
        </svg>
      )}

      {variant === "truthlens" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <rect x="65" y="64" width="220" height="145" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
          {[92, 114, 136, 158, 180].map((y, i) => (
            <rect key={y} x="86" y={y} width={i === 2 ? 120 : 178} height="8" fill={i === 2 ? "var(--accent)" : "var(--fg-muted)"} opacity={i === 2 ? 0.9 : 0.35} />
          ))}
          <circle cx="385" cy="136" r="56" fill="var(--bg-elevated)" stroke="var(--accent-2)" strokeWidth="3" />
          <path d="M352 136 a33 33 0 1 1 66 0" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
          <text x="385" y="148" textAnchor="middle" fill="var(--fg)" fontSize="18" fontWeight="800" fontFamily="monospace">
            TF-IDF
          </text>
          <line x1="285" y1="136" x2="329" y2="136" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 4" />
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            NLP · OCR · CREDIBILITY SCORING
          </text>
        </svg>
      )}

      {variant === "smartsync" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={75 + i * 160} y="82" width="128" height="112" fill="var(--bg-elevated)" stroke={i === 1 ? "var(--accent)" : "var(--accent-2)"} strokeWidth="2.2" />
              <rect x={91 + i * 160} y={145 - i * 14} width="24" height={34 + i * 14} fill="var(--accent-2)" opacity="0.8" />
              <rect x={125 + i * 160} y={128 + i * 8} width="24" height={51 - i * 8} fill="var(--accent)" opacity="0.85" />
              <rect x={159 + i * 160} y="114" width="24" height="65" fill="var(--fg)" opacity="0.55" />
              <text x={139 + i * 160} y="102" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="monospace">
                STORE 0{i + 1}
              </text>
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            REAL-TIME SYNC // SUPABASE · FORECASTING
          </text>
        </svg>
      )}

      {variant === "sales-analytics" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <rect x="65" y="62" width="470" height="150" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="2" />
          {[100, 140, 180].map((y) => (
            <line key={y} x1="85" y1={y} x2="515" y2={y} stroke="var(--border)" strokeDasharray="4 4" />
          ))}
          <polyline points="90,175 155,148 220,160 285,122 350,130 415,96 495,84" stroke="var(--accent-2)" strokeWidth="3" fill="none" />
          <polyline points="90,185 155,168 220,158 285,140 350,126 415,112 495,102" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="6 4" fill="none" />
          {[90, 220, 350, 495].map((x, i) => (
            <circle key={x} cx={x} cy={[175, 160, 130, 84][i]} r="5" fill="var(--fg)" stroke="var(--accent-2)" strokeWidth="2" />
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            STREAMLIT BI // EMA FORECASTING
          </text>
        </svg>
      )}

      {variant === "smartzero" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <rect x="65" y="56" width="290" height="158" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="65" y1="82" x2="355" y2="82" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="84" cy="69" r="4" fill="var(--accent)" />
          <circle cx="99" cy="69" r="4" fill="var(--accent-2)" />
          <circle cx="114" cy="69" r="4" fill="var(--fg-muted)" />
          <rect x="92" y="108" width="44" height="36" fill="var(--accent-2)" opacity="0.85" />
          <rect x="148" y="108" width="44" height="36" fill="var(--accent)" opacity="0.9" />
          <rect x="204" y="108" width="44" height="36" fill="var(--bg-soft)" stroke="var(--fg)" />
          <rect x="260" y="108" width="44" height="36" fill="var(--accent-2)" opacity="0.55" />
          <path d="M170 152 L170 176 L282 176" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="380" y="56" width="155" height="158" fill="var(--bg-elevated)" stroke="var(--accent-2)" strokeWidth="2" />
          <text x="398" y="82" fill="var(--fg)" fontSize="11" fontWeight="700" fontFamily="monospace">
            STATE SYNC
          </text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="398" y={102 + i * 26} width={115 - i * 18} height="12" fill={i === 0 ? "var(--accent)" : "var(--accent-2)"} opacity={1 - i * 0.18} />
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            AI DSA TUTOR // EXCALIDRAW · EDGE-TTS
          </text>
        </svg>
      )}

      {variant === "eventos" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {[78, 128, 178].map((y) => (
            <line key={y} x1="58" y1={y} x2="542" y2={y} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="4 4" />
          ))}
          <rect x="75" y="64" width="140" height="28" fill="var(--accent-2)" opacity="0.85" />
          <rect x="245" y="64" width="110" height="28" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" />
          <rect x="385" y="64" width="135" height="28" fill="var(--accent)" opacity="0.9" />
          <rect x="115" y="114" width="180" height="28" fill="var(--bg-elevated)" stroke="var(--fg)" strokeWidth="2" />
          <rect x="325" y="114" width="160" height="28" fill="var(--accent-2)" opacity="0.7" />
          <rect x="85" y="164" width="215" height="28" fill="var(--accent)" opacity="0.6" />
          <rect x="330" y="164" width="190" height="28" fill="var(--bg-elevated)" stroke="var(--accent-2)" strokeWidth="2" />
          <path d="M298 92 C 298 118, 385 110, 385 92" stroke="var(--fg)" strokeWidth="2" />
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            CONSTRAINT-AWARE SCHEDULE RECOVERY
          </text>
        </svg>
      )}

      {variant === "railmind" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          <path d="M40 165 H240 L310 105 H560" stroke="var(--accent-2)" strokeWidth="4" />
          <path d="M40 185 H260 L330 125 H560" stroke="var(--accent-2)" strokeWidth="2" opacity="0.55" />
          <path d="M40 165 H560" stroke="var(--fg)" strokeWidth="2.2" strokeDasharray="10 8" opacity="0.5" />
          {[
            { x: 110, y: 165, c: "var(--fg)" },
            { x: 240, y: 165, c: "var(--accent)" },
            { x: 310, y: 105, c: "var(--accent-2)" },
            { x: 470, y: 105, c: "var(--fg)" },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="14" fill="var(--bg-elevated)" stroke={n.c} strokeWidth="2.5" />
              <circle cx={n.x} cy={n.y} r="5" fill={n.c} />
            </g>
          ))}
          <rect x="358" y="156" width="180" height="44" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
          <text x="448" y="182" textAnchor="middle" fill="var(--fg)" fontSize="11" fontWeight="700" fontFamily="monospace" letterSpacing="1.5">
            PROTOTYPE // WIP
          </text>
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            RAILWAY OPS API // FASTAPI · POSTGRES
          </text>
        </svg>
      )}
    </div>
  );
}

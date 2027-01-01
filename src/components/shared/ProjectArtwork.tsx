import type { Project } from "@/types";

/**
 * Original abstract technical SVG visuals representing each project's domain.
 * Uses active theme CSS variables so artwork adapts seamlessly across EARTH-616, EARTH-42, and EARTH-1610.
 */
export function ProjectArtwork({
  variant,
  compact = false,
}: {
  variant: Project["artworkVariant"];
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
          {/* Dependency graph edges */}
          <g stroke="var(--accent-2)" strokeWidth="1.8" strokeOpacity="0.65">
            <line x1="120" y1="70" x2="255" y2="115" />
            <line x1="255" y1="115" x2="390" y2="65" />
            <line x1="255" y1="115" x2="345" y2="190" />
            <line x1="120" y1="70" x2="175" y2="195" />
            <line x1="175" y1="195" x2="345" y2="190" />
            <line x1="390" y1="65" x2="495" y2="130" />
            <line x1="345" y1="190" x2="495" y2="130" />
          </g>
          {/* Tarjan SCC cycle highlight */}
          <path
            d="M255 115 L390 65 L345 190 Z"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            fill="color-mix(in srgb, var(--accent) 10%, transparent)"
          />
          {/* Nodes */}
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
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                fill="var(--fg)"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                {n.label}
              </text>
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            STATIC GRAPH // ZERO-EXECUTION // v3.0.0
          </text>
        </svg>
      )}

      {variant === "ai-suite" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {/* Connecting bus */}
          <g stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 5" opacity="0.7">
            <line x1="125" y1="138" x2="300" y2="138" />
            <line x1="300" y1="138" x2="475" y2="138" />
          </g>
          {/* Central hub ring */}
          <circle cx="300" cy="138" r="78" stroke="var(--accent)" strokeWidth="1.4" strokeOpacity="0.35" strokeDasharray="8 6" />
          {/* Three module cards */}
          {[
            { x: 55, title: "JARVIS", sub: "VOICE · VISION", color: "var(--accent)" },
            { x: 230, title: "FRIDAY", sub: "AI IDE · CODE", color: "var(--accent-2)" },
            { x: 405, title: "EDITH", sub: "SYS · SECURITY", color: "var(--fg)" },
          ].map((m) => (
            <g key={m.title}>
              <rect
                x={m.x}
                y="88"
                width="140"
                height="100"
                fill="var(--bg-elevated)"
                stroke={m.color}
                strokeWidth="2.5"
              />
              <rect x={m.x} y="88" width="140" height="8" fill={m.color} />
              <text
                x={m.x + 70}
                y="136"
                textAnchor="middle"
                fill="var(--fg)"
                fontSize="20"
                fontWeight="800"
                fontFamily="sans-serif"
                letterSpacing="2"
              >
                {m.title}
              </text>
              <text
                x={m.x + 70}
                y="160"
                textAnchor="middle"
                fill="var(--fg-muted)"
                fontSize="9.5"
                fontFamily="monospace"
                letterSpacing="1.4"
              >
                {m.sub}
              </text>
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            UNIFIED DESKTOP ECOSYSTEM // 2× FIRST PRIZE
          </text>
        </svg>
      )}

      {variant === "smartzero" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {/* Mock terminal / assessment window */}
          <rect x="65" y="56" width="290" height="158" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="65" y1="82" x2="355" y2="82" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="84" cy="69" r="4" fill="var(--accent)" />
          <circle cx="99" cy="69" r="4" fill="var(--accent-2)" />
          <circle cx="114" cy="69" r="4" fill="var(--fg-muted)" />
          {/* Code bars */}
          <rect x="85" y="102" width="110" height="8" fill="var(--accent)" opacity="0.85" />
          <rect x="85" y="122" width="210" height="7" fill="var(--fg-muted)" opacity="0.45" />
          <rect x="105" y="140" width="175" height="7" fill="var(--accent-2)" opacity="0.7" />
          <rect x="105" y="158" width="145" height="7" fill="var(--fg-muted)" opacity="0.4" />
          <rect x="85" y="178" width="190" height="8" fill="var(--fg)" opacity="0.65" />
          {/* Leaderboard card */}
          <rect x="380" y="56" width="155" height="158" fill="var(--bg-elevated)" stroke="var(--accent-2)" strokeWidth="2" />
          <text x="398" y="82" fill="var(--fg)" fontSize="11" fontWeight="700" fontFamily="monospace">
            RANKINGS
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="398" y={102 + i * 26} width={115 - i * 18} height="12" fill={i === 0 ? "var(--accent)" : "var(--accent-2)"} opacity={1 - i * 0.18} />
            </g>
          ))}
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            ASSESSMENT ENGINE // CODE · SQL · MCQ
          </text>
        </svg>
      )}

      {variant === "eventos" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {/* Timeline tracks */}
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
          {/* Recovery arrow */}
          <path d="M298 92 C 298 118, 385 110, 385 92" stroke="var(--fg)" strokeWidth="2" />
          <text x="24" y="34" fill="var(--fg-muted)" fontSize="11" fontFamily="monospace" letterSpacing="2">
            CONSTRAINT-AWARE SCHEDULE RECOVERY
          </text>
        </svg>
      )}

      {variant === "railmind" && (
        <svg viewBox="0 0 600 260" className="relative h-full w-full" fill="none">
          {/* Rail lines */}
          <path d="M40 165 H240 L310 105 H560" stroke="var(--accent-2)" strokeWidth="4" />
          <path d="M40 185 H260 L330 125 H560" stroke="var(--accent-2)" strokeWidth="2" opacity="0.55" />
          <path d="M40 165 H560" stroke="var(--fg)" strokeWidth="2.2" strokeDasharray="10 8" opacity="0.5" />
          {/* Nodes */}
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

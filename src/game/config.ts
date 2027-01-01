export type DifficultyId = "easy" | "medium" | "hard";

export type GamePhase = "menu" | "playing" | "paused" | "gameover";

export interface DifficultyConfig {
  id: DifficultyId;
  name: string;
  tagline: string;
  stars: 1 | 2 | 3;
  startSpeed: number; // px/s
  maxSpeed: number; // px/s
  speedRamp: number; // px/s per second
  gravity: number; // px/s^2
  jumpVelocity: number; // px/s (negative = up)
  swingLift: number; // upward pull while swinging
  swingBoost: number; // forward momentum factor
  minGap: number; // min px between obstacles
  maxGap: number; // max px between obstacles
  roofGapChance: number; // probability of an open rooftop chasm
  roofGapWidth: [number, number]; // min/max chasm px
  hitboxInset: number; // forgiving px shrunk inward
  tokenChance: number; // probability of token arc spawning
  tokenValue: number; // base points per token
  multiplier: number; // score multiplier
  protectorThreshold: number; // score required for EARTH-616 PROTECTOR UNLOCKED
  bombChance: number; // probability of bomb spawn per cycle
  gliderInterval: [number, number]; // min/max seconds between Goblin Glider spawns
  gliderSpeed: number; // horizontal approach speed px/s
  gliderHp: number; // projectile hits to disable glider
  shootCooldown: number; // seconds between combat web shots
  accent: string;
  badgeText: string;
  features: string[];
}

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: "easy",
    name: "FRIENDLY NEIGHBORHOOD",
    tagline: "Relaxed pace for learning jumps, swings, and rooftop flow.",
    stars: 1,
    startSpeed: 240,
    maxSpeed: 420,
    speedRamp: 6,
    gravity: 1380,
    jumpVelocity: -570,
    swingLift: 1750,
    swingBoost: 1.08,
    minGap: 350,
    maxGap: 500,
    roofGapChance: 0.22,
    roofGapWidth: [110, 170],
    hitboxInset: 10,
    tokenChance: 0.85,
    tokenValue: 25,
    multiplier: 1,
    protectorThreshold: 1000,
    bombChance: 0.25,
    gliderInterval: [8.5, 12],
    gliderSpeed: 120,
    gliderHp: 1,
    shootCooldown: 0.25,
    accent: "#16a34a",
    badgeText: "EASY · 1×",
    features: [
      "Slow starting speed & gentle ramp",
      "Wide obstacle spacing & forgiving hitboxes",
      "Frequent spider tokens & buoyant swings",
    ],
  },
  medium: {
    id: "medium",
    name: "WEB WARRIOR",
    tagline: "Balanced rooftop arcade speed, rhythm, and risk-reward.",
    stars: 2,
    startSpeed: 320,
    maxSpeed: 560,
    speedRamp: 10,
    gravity: 1520,
    jumpVelocity: -590,
    swingLift: 1620,
    swingBoost: 1.05,
    minGap: 265,
    maxGap: 410,
    roofGapChance: 0.34,
    roofGapWidth: [130, 210],
    hitboxInset: 6,
    tokenChance: 0.65,
    tokenValue: 25,
    multiplier: 1.5,
    protectorThreshold: 2000,
    bombChance: 0.42,
    gliderInterval: [5.5, 8.5],
    gliderSpeed: 175,
    gliderHp: 1,
    shootCooldown: 0.36,
    accent: "#1676D2",
    badgeText: "MEDIUM · 1.5×",
    features: [
      "Balanced starting speed & escalation",
      "Standard collision & swing physics",
      "Balanced token arcs & 1.5× multiplier",
    ],
  },
  hard: {
    id: "hard",
    name: "SPIDER-VERSE LEGEND",
    tagline: "High-speed precision swinging with tighter margins and big multipliers.",
    stars: 3,
    startSpeed: 410,
    maxSpeed: 720,
    speedRamp: 15,
    gravity: 1680,
    jumpVelocity: -615,
    swingLift: 1500,
    swingBoost: 1.02,
    minGap: 215,
    maxGap: 335,
    roofGapChance: 0.45,
    roofGapWidth: [150, 245],
    hitboxInset: 3,
    tokenChance: 0.48,
    tokenValue: 30,
    multiplier: 2.5,
    protectorThreshold: 3500,
    bombChance: 0.58,
    gliderInterval: [3.8, 6.2],
    gliderSpeed: 235,
    gliderHp: 2,
    shootCooldown: 0.48,
    accent: "#E52B43",
    badgeText: "HARD · 2.5×",
    features: [
      "Fast starting speed & rapid escalation",
      "Tight obstacle spacing & sharp hitboxes",
      "Fewer tokens & 2.5× score multiplier",
    ],
  },
};

export const DIFFICULTY_LIST: DifficultyConfig[] = [
  DIFFICULTIES.easy,
  DIFFICULTIES.medium,
  DIFFICULTIES.hard,
];

const bestKey = (d: DifficultyId) => `earth616-arcade-best-${d}`;

export function loadBestScore(difficulty: DifficultyId): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem(bestKey(difficulty));
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(difficulty: DifficultyId, score: number): number {
  const prev = loadBestScore(difficulty);
  const next = Math.max(prev, Math.floor(score));
  if (typeof window !== "undefined" && next > prev) {
    try {
      localStorage.setItem(bestKey(difficulty), String(next));
    } catch {}
  }
  return next;
}

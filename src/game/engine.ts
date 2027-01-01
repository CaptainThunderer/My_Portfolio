import { arcadeAudio } from "./audio";
import {
  DIFFICULTIES,
  loadBestScore,
  saveBestScore,
  type DifficultyId,
  type GamePhase,
} from "./config";
import {
  drawObstacleSprite,
  drawPixelHero,
  drawPixelMoon,
  drawSpiderToken,
  drawWebAnchor,
  type HeroPose,
} from "./sprites";

interface RoofSegment {
  x: number;
  w: number;
  y: number;
  windows: Array<{ ox: number; oy: number; lit: boolean }>;
}

interface Obstacle {
  kind: "ac" | "tower" | "drone" | "barrier";
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Token {
  x: number;
  y: number;
  collected: boolean;
}

interface WebAnchor {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface Callout {
  text: string;
  x: number;
  y: number;
  life: number;
  maxLife: number;
  color: string;
}

export interface GameSnapshot {
  phase: GamePhase;
  difficulty: DifficultyId;
  score: number;
  distance: number;
  tokens: number;
  best: number;
  isNewBest: boolean;
  protectorUnlocked: boolean;
  speed: number;
}

const HERO_W = 30;
const HERO_H = 42;

type WebState = "idle" | "shooting" | "attached";

/**
 * Standalone HTML5 Canvas 2D arcade engine for WEB-SLINGER: EARTH-616.
 * Features genuine pendulum rope-length constraint web-swinging, animated
 * web projectile shooting, overhead anchor points, 8 distinct pixel-art hero
 * animation states, comic THWIP/SWING callouts, and throttled UI snapshots.
 */
export class WebSlingerEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private onSnapshot: (snap: GameSnapshot) => void;

  private width = 960;
  private height = 500;
  private raf = 0;
  private lastTs = 0;
  private elapsed = 0;
  private lastEmit = 0;

  private phase: GamePhase = "menu";
  private difficulty: DifficultyId = "medium";

  // Player state
  private px = 140;
  private py = 260;
  private vx = 0;
  private vy = 0;
  private onGround = false;
  private coyote = 0;
  private jumpsLeft = 2;
  private landTimer = 0;
  private hitTimer = 0;

  // Web shooting & pendulum swinging state
  private webState: WebState = "idle";
  private webShootProgress = 0;
  private webAnchorX = 0;
  private webAnchorY = 0;
  private ropeLength = 150;
  private swingRecoil = 0;
  private recoilX = 0;
  private recoilY = 0;

  // Controls
  private keys = new Set<string>();
  private swingHeld = false;

  // World entities
  private speed = 320;
  private distance = 0;
  private tokenCount = 0;
  private bonusScore = 0;
  private best = 0;
  private isNewBest = false;
  private protectorUnlocked = false;
  private nextObstacleX = 640;
  private nextAnchorX = 280;

  private roofs: RoofSegment[] = [];
  private anchors: WebAnchor[] = [];
  private obstacles: Obstacle[] = [];
  private tokens: Token[] = [];
  private particles: Particle[] = [];
  private callouts: Callout[] = [];
  private stars: Array<{ x: number; y: number; r: number }> = [];
  private skyScroll = 0;
  private midScroll = 0;
  private screenShake = 0;

  constructor(
    canvas: HTMLCanvasElement,
    onSnapshot: (snap: GameSnapshot) => void,
    initialDifficulty: DifficultyId = "medium"
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not acquire 2D canvas context.");
    this.ctx = ctx;
    this.onSnapshot = onSnapshot;
    this.difficulty = initialDifficulty;
    this.best = loadBestScore(initialDifficulty);

    this.resize();
    this.initStars();
    this.resetWorld();
    this.bindEvents();
    this.emit(true);
    this.lastTs = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  private get cfg() {
    return DIFFICULTIES[this.difficulty];
  }

  private getThemeColors() {
    const s = getComputedStyle(document.documentElement);
    const theme = document.documentElement.dataset.theme || "616";
    const isLight = theme === "42";
    return {
      isLight,
      skyTop: isLight ? "#e8e3d9" : theme === "1610" ? "#0d071c" : "#080b16",
      skyBottom: isLight ? "#f6f4ef" : theme === "1610" ? "#1e123a" : "#12182c",
      accent: s.getPropertyValue("--accent").trim() || "#E52B43",
      accent2: s.getPropertyValue("--accent-2").trim() || "#1676D2",
      fg: s.getPropertyValue("--fg").trim() || "#F3F1EB",
      roofFill: isLight ? "#2a2d3a" : "#141827",
      roofTop: isLight ? "#d9263e" : "#1e2a4a",
      windowLit: isLight ? "#f59e0b" : "#38bdf8",
    };
  }

  private initStars() {
    this.stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * 1400,
      y: Math.random() * 240,
      r: Math.random() > 0.7 ? 2.5 : 1.5,
    }));
  }

  public resize = () => {
    const parent = this.canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : { width: 960, height: 500 };
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(360, Math.min(540, Math.floor(rect.height || 480)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
  };

  private makeRoof(x: number, w: number, y: number): RoofSegment {
    const windows: RoofSegment["windows"] = [];
    for (let ox = 18; ox < w - 18; ox += 28) {
      for (let oy = 26; oy < this.height - y - 20; oy += 32) {
        windows.push({ ox, oy, lit: Math.random() > 0.55 });
      }
    }
    return { x, w, y, windows };
  }

  private resetWorld() {
    const baseRoofY = Math.round(this.height * 0.75);
    this.speed = this.cfg.startSpeed;
    this.distance = 0;
    this.tokenCount = 0;
    this.bonusScore = 0;
    this.isNewBest = false;
    this.protectorUnlocked = false;
    this.best = loadBestScore(this.difficulty);

    this.px = Math.round(Math.min(180, this.width * 0.22));
    this.py = baseRoofY - HERO_H;
    this.vx = 0;
    this.vy = 0;
    this.onGround = true;
    this.coyote = 0.1;
    this.jumpsLeft = 2;
    this.landTimer = 0;
    this.hitTimer = 0;

    this.webState = "idle";
    this.webShootProgress = 0;
    this.swingHeld = false;
    this.swingRecoil = 0;
    this.screenShake = 0;

    this.roofs = [this.makeRoof(0, this.width + 260, baseRoofY)];
    this.anchors = [];
    this.nextAnchorX = 240;
    while (this.nextAnchorX < this.width + 480) {
      this.anchors.push({
        x: this.nextAnchorX,
        y: Math.round(this.height * (0.13 + Math.random() * 0.1)),
      });
      this.nextAnchorX += 195 + Math.random() * 75;
    }

    this.obstacles = [];
    this.tokens = [];
    this.particles = [];
    this.callouts = [];
    this.nextObstacleX = this.width * 0.72;
  }

  public setDifficulty(diff: DifficultyId) {
    this.difficulty = diff;
    this.best = loadBestScore(diff);
    this.emit(true);
  }

  public startGame(diff?: DifficultyId) {
    if (diff) this.difficulty = diff;
    this.resetWorld();
    this.phase = "playing";
    this.emit(true);
  }

  public pauseGame() {
    if (this.phase === "playing") {
      this.phase = "paused";
      this.swingHeld = false;
      this.webState = "idle";
      this.emit(true);
    }
  }

  public resumeGame() {
    if (this.phase === "paused") {
      this.phase = "playing";
      this.lastTs = performance.now();
      this.emit(true);
    }
  }

  public returnToMenu() {
    this.phase = "menu";
    this.resetWorld();
    this.emit(true);
  }

  private spawnCallout(text: string, x: number, y: number, color: string) {
    this.callouts.push({ text, x, y, life: 0.55, maxLife: 0.55, color });
  }

  private findBestAnchor(): WebAnchor {
    const heroX = this.px + HERO_W;
    // Prefer an overhead anchor slightly ahead of the hero for a satisfying pendulum arc
    const candidates = this.anchors.filter(
      (a) => a.x > heroX + 45 && a.x < heroX + 340
    );
    if (candidates.length > 0) {
      candidates.sort((a, b) => Math.abs(a.x - (heroX + 160)) - Math.abs(b.x - (heroX + 160)));
      return candidates[0];
    }
    // Always guarantee a fair fallback anchor if none in exact band
    return { x: heroX + 165, y: Math.round(this.height * 0.16) };
  }

  public triggerJump() {
    if (this.phase !== "playing") return;
    if (this.onGround || this.coyote > 0 || this.jumpsLeft > 0 || this.webState !== "idle") {
      if (this.webState === "attached") {
        this.releaseWeb(true);
      } else {
        this.webState = "idle";
        this.swingHeld = false;
      }
      this.vy = this.cfg.jumpVelocity;
      this.onGround = false;
      this.coyote = 0;
      this.jumpsLeft = Math.max(0, this.jumpsLeft - 1);
      arcadeAudio.jump();
      this.spawnParticles(this.px + HERO_W / 2, this.py + HERO_H, "#F3F1EB", 6);
    }
  }

  public setSwingHold(active: boolean) {
    if (this.phase !== "playing") return;
    if (active && !this.swingHeld) {
      this.swingHeld = true;
      this.initiateWebShot();
    } else if (!active && this.swingHeld) {
      this.swingHeld = false;
      if (this.webState !== "idle") {
        this.releaseWeb(false);
      }
    }
  }

  private initiateWebShot() {
    const target = this.findBestAnchor();
    this.webAnchorX = target.x;
    this.webAnchorY = target.y;
    this.webState = "shooting";
    this.webShootProgress = 0;
    arcadeAudio.web();
    const handX = this.px + HERO_W;
    const handY = this.py + 10;
    this.spawnParticles(handX, handY, "#FFFFFF", 5);
    this.spawnCallout("THWIP!", handX + 16, handY - 18, "#E52B43");
  }

  private releaseWeb(fromJump: boolean) {
    this.recoilX = this.webAnchorX;
    this.recoilY = this.webAnchorY;
    this.swingRecoil = 0.22;
    this.webState = "idle";
    // Preserve heroic upward momentum when releasing a swing
    if (!fromJump) {
      this.vy = Math.min(this.vy, -250 * this.cfg.swingBoost);
      this.spawnCallout("SWING!", this.px + 24, this.py - 18, "#1676D2");
    }
    this.jumpsLeft = 1;
  }

  private spawnParticles(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 180,
        vy: (Math.random() - 0.7) * 180,
        life: 0.32 + Math.random() * 0.25,
        color,
        size: 3 + Math.random() * 2,
      });
    }
  }

  private currentScore(): number {
    const raw = this.distance * 0.2 + this.bonusScore;
    return Math.floor(raw * this.cfg.multiplier);
  }

  private emit(force = false) {
    const now = performance.now();
    if (!force && now - this.lastEmit < 75) return;
    this.lastEmit = now;
    this.onSnapshot({
      phase: this.phase,
      difficulty: this.difficulty,
      score: this.currentScore(),
      distance: Math.floor(this.distance),
      tokens: this.tokenCount,
      best: this.best,
      isNewBest: this.isNewBest,
      protectorUnlocked: this.protectorUnlocked,
      speed: Math.round(this.speed),
    });
  }

  private triggerGameOver() {
    if (this.phase === "gameover") return;
    this.phase = "gameover";
    this.webState = "idle";
    this.swingHeld = false;
    this.hitTimer = 0.6;
    this.screenShake = 0.35;
    arcadeAudio.gameOver();
    this.spawnParticles(this.px + HERO_W / 2, this.py + HERO_H / 2, "#E52B43", 18);

    const score = this.currentScore();
    const prevBest = loadBestScore(this.difficulty);
    this.best = saveBestScore(this.difficulty, score);
    this.isNewBest = score > prevBest;

    if (score >= this.cfg.protectorThreshold) {
      this.protectorUnlocked = true;
      arcadeAudio.achievement();
    }
    this.emit(true);
  }

  private ensureWorldSpawns() {
    const baseRoofY = Math.round(this.height * 0.75);

    // Overhead web anchor points
    while (this.nextAnchorX < this.width + 480) {
      this.anchors.push({
        x: this.nextAnchorX,
        y: Math.round(this.height * (0.12 + Math.random() * 0.11)),
      });
      this.nextAnchorX += 195 + Math.random() * 80;
    }

    // Rooftops
    while (
      this.roofs.length === 0 ||
      this.roofs[this.roofs.length - 1].x + this.roofs[this.roofs.length - 1].w < this.width + 520
    ) {
      const last = this.roofs[this.roofs.length - 1];
      const hasGap = Math.random() < this.cfg.roofGapChance && this.distance > 18;
      const gap = hasGap
        ? this.cfg.roofGapWidth[0] + Math.random() * (this.cfg.roofGapWidth[1] - this.cfg.roofGapWidth[0])
        : 0;
      const startX = last ? last.x + last.w + gap : 0;
      const w = 320 + Math.random() * 340;
      const yDelta = (Math.random() - 0.5) * 60;
      const y = Math.round(Math.max(this.height * 0.62, Math.min(this.height * 0.8, baseRoofY + yDelta)));
      this.roofs.push(this.makeRoof(startX, w, y));

      if (hasGap && Math.random() < this.cfg.tokenChance + 0.15) {
        for (let i = 0; i < 3; i++) {
          const tx = startX - gap * (0.75 - i * 0.25);
          const ty = Math.min(last.y, y) - 96 - Math.sin((i / 2) * Math.PI) * 44;
          this.tokens.push({ x: tx, y: ty, collected: false });
        }
      }
    }

    // Obstacles
    if (this.nextObstacleX < this.width + 320) {
      const roof = this.roofs.find(
        (r) => this.nextObstacleX > r.x + 70 && this.nextObstacleX < r.x + r.w - 90
      );
      if (roof) {
        const roll = Math.random();
        let obs: Obstacle;
        if (roll < 0.26 && this.distance > 25) {
          obs = { kind: "drone", x: this.nextObstacleX, y: roof.y - 108 - Math.random() * 36, w: 38, h: 24 };
        } else if (roll < 0.52) {
          obs = { kind: "tower", x: this.nextObstacleX, y: roof.y - 54, w: 36, h: 54 };
        } else if (roll < 0.78) {
          obs = { kind: "ac", x: this.nextObstacleX, y: roof.y - 34, w: 42, h: 34 };
        } else {
          obs = { kind: "barrier", x: this.nextObstacleX, y: roof.y - 38, w: 32, h: 38 };
        }
        this.obstacles.push(obs);

        if (Math.random() < this.cfg.tokenChance) {
          this.tokens.push({
            x: obs.x + obs.w / 2,
            y: obs.y - (obs.kind === "drone" ? 42 : 66),
            collected: false,
          });
        }
      }

      const gap = this.cfg.minGap + Math.random() * (this.cfg.maxGap - this.cfg.minGap);
      this.nextObstacleX += gap;
    }
  }

  private update(dt: number) {
    this.elapsed += dt;
    if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - dt);
    if (this.swingRecoil > 0) this.swingRecoil = Math.max(0, this.swingRecoil - dt);
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);
    if (this.hitTimer > 0) this.hitTimer = Math.max(0, this.hitTimer - dt);

    if (this.phase === "menu") {
      this.skyScroll = (this.skyScroll + 16 * dt) % 1400;
      this.midScroll = (this.midScroll + 42 * dt) % 600;
      return;
    }
    if (this.phase !== "playing") return;

    this.speed = Math.min(this.cfg.maxSpeed, this.speed + this.cfg.speedRamp * dt);
    const dx = this.speed * dt;
    this.distance += dx * 0.08;
    this.skyScroll = (this.skyScroll + dx * 0.1) % 1400;
    this.midScroll = (this.midScroll + dx * 0.28) % 600;

    // Optional horizontal nudge (A/D)
    const moveSpeed = 240;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) this.vx = -moveSpeed;
    else if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) this.vx = moveSpeed;
    else this.vx = 0;

    this.px = Math.max(48, Math.min(this.width * 0.42, this.px + this.vx * dt));

    // Scroll world left
    for (const r of this.roofs) r.x -= dx;
    for (const a of this.anchors) a.x -= dx;
    for (const o of this.obstacles) o.x -= dx;
    for (const t of this.tokens) t.x -= dx;
    this.nextObstacleX -= dx;
    this.nextAnchorX -= dx;
    if (this.webState !== "idle") this.webAnchorX -= dx;
    if (this.swingRecoil > 0) this.recoilX -= dx;

    // Cull off-screen entities
    this.roofs = this.roofs.filter((r) => r.x + r.w > -120);
    this.anchors = this.anchors.filter((a) => a.x > -80);
    this.obstacles = this.obstacles.filter((o) => o.x + o.w > -80);
    this.tokens = this.tokens.filter((t) => !t.collected && t.x > -60);

    // Web projectile travel → attach into pendulum constraint
    if (this.webState === "shooting") {
      this.webShootProgress = Math.min(1, this.webShootProgress + dt * 11);
      if (this.webShootProgress >= 1) {
        this.webState = "attached";
        this.onGround = false;
        const handX = this.px + HERO_W - 2;
        const handY = this.py + 8;
        const dist = Math.hypot(handX - this.webAnchorX, handY - this.webAnchorY);
        this.ropeLength = Math.max(105, Math.min(250, dist * 0.92));
        // Give crisp upward lift on catch
        this.vy = Math.min(this.vy - 120, -140);
        this.spawnParticles(this.webAnchorX, this.webAnchorY, "#FFFFFF", 6);
      }
    }

    const prevBottom = this.py + HERO_H;

    // Apply gravity + real pendulum rope-length constraint when attached
    if (this.webState === "attached") {
      this.vy += this.cfg.gravity * 0.85 * dt;
      this.py += this.vy * dt;

      const hx = this.px + HERO_W - 2;
      const hy = this.py + 8;
      const rx = hx - this.webAnchorX;
      const ry = hy - this.webAnchorY;
      const dist = Math.hypot(rx, ry);

      if (dist > this.ropeLength && dist > 1) {
        // Pull back onto pendulum circle arc
        const nx = rx / dist;
        const ny = ry / dist;
        const newHy = this.webAnchorY + ny * this.ropeLength;
        this.py = newHy - 8;

        // Remove outward radial velocity (preserve tangential swing momentum!)
        const radialVel = this.vx * nx + this.vy * ny;
        if (radialVel > 0) {
          this.vy -= radialVel * ny;
        }
        // Gentle pendulum lift boost for responsive forward swinging
        this.vy -= this.cfg.swingLift * 0.24 * dt;
      }

      // Clamp upper viewport boundary
      if (this.py < 42) {
        this.py = 42;
        this.vy = Math.max(0, this.vy);
      }

      // Automatically re-attach ahead if anchor swings far behind while still held
      if (this.webAnchorX < this.px - 95) {
        if (this.swingHeld) {
          this.initiateWebShot();
        } else {
          this.releaseWeb(false);
        }
      }
    } else {
      this.vy += this.cfg.gravity * dt;
      this.py += this.vy * dt;
    }

    // Rooftop landing collision
    const wasOnGround = this.onGround;
    this.onGround = false;
    const heroLeft = this.px + 6;
    const heroRight = this.px + HERO_W - 6;
    const nextBottom = this.py + HERO_H;

    for (const r of this.roofs) {
      const withinX = heroRight > r.x && heroLeft < r.x + r.w;
      if (withinX && this.vy >= 0 && prevBottom <= r.y + 18 && nextBottom >= r.y) {
        this.py = r.y - HERO_H;
        this.vy = 0;
        this.onGround = true;
        this.coyote = 0.1;
        this.jumpsLeft = 2;
        if (!wasOnGround) {
          this.landTimer = 0.12;
          this.spawnParticles(this.px + HERO_W / 2, r.y, "#F3F1EB", 4);
        }
        if (this.webState === "attached" && !this.swingHeld) {
          this.webState = "idle";
        }
        break;
      }
    }
    if (!this.onGround && this.coyote > 0) this.coyote = Math.max(0, this.coyote - dt);

    // Fall into chasm
    if (this.py > this.height + 60) {
      this.triggerGameOver();
      return;
    }

    // Obstacle collision
    const inset = this.cfg.hitboxInset;
    const hx1 = this.px + inset;
    const hy1 = this.py + inset;
    const hx2 = this.px + HERO_W - inset;
    const hy2 = this.py + HERO_H - inset;

    for (const o of this.obstacles) {
      const ox1 = o.x + inset * 0.6;
      const oy1 = o.y + inset * 0.6;
      const ox2 = o.x + o.w - inset * 0.6;
      const oy2 = o.y + o.h - inset * 0.6;
      if (hx2 > ox1 && hx1 < ox2 && hy2 > oy1 && hy1 < oy2) {
        this.triggerGameOver();
        return;
      }
    }

    // Collect tokens
    for (const t of this.tokens) {
      if (t.collected) continue;
      if (Math.hypot(this.px + HERO_W / 2 - t.x, this.py + HERO_H / 2 - t.y) < 30) {
        t.collected = true;
        this.tokenCount += 1;
        this.bonusScore += this.cfg.tokenValue;
        arcadeAudio.token();
        this.spawnParticles(t.x, t.y, "#38bdf8", 8);
      }
    }

    // Particles & callouts
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);

    for (const c of this.callouts) {
      c.y -= 28 * dt;
      c.life -= dt;
    }
    this.callouts = this.callouts.filter((c) => c.life > 0);

    this.ensureWorldSpawns();
    this.emit(false);
  }

  private draw() {
    const ctx = this.ctx;
    const colors = this.getThemeColors();
    const w = this.width;
    const h = this.height;

    ctx.save();
    if (this.screenShake > 0) {
      const mag = this.screenShake * 18;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, colors.skyTop);
    sky.addColorStop(1, colors.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Stars
    ctx.fillStyle = colors.isLight ? "rgba(20,21,27,0.12)" : "rgba(243,241,235,0.65)";
    for (const st of this.stars) {
      const sx = (st.x - this.skyScroll + 1400) % 1400;
      if (sx <= w) ctx.fillRect(Math.round(sx), Math.round(st.y), st.r, st.r);
    }

    // Clean circular crescent moon (fixed white L artifact)
    drawPixelMoon(
      ctx,
      w - 92,
      74,
      24,
      colors.isLight ? colors.accent : "#f3f1eb",
      colors.skyTop
    );

    // Distant New York skyline parallax
    ctx.fillStyle = colors.isLight ? "rgba(20,21,27,0.09)" : "rgba(22,30,54,0.85)";
    for (let x = -Math.round(this.midScroll); x < w + 120; x += 60) {
      const bh = 110 + ((Math.abs(Math.floor(x / 60)) * 37) % 120);
      ctx.fillRect(x, h - bh - 40, 52, bh + 40);
      if (Math.abs(x) % 180 === 0) {
        ctx.fillRect(x + 24, h - bh - 68, 4, 28);
      }
    }

    // Overhead web anchor points
    const activeTarget = this.phase === "playing" ? this.findBestAnchor() : null;
    for (const a of this.anchors) {
      const isTarget =
        (this.webState !== "idle" && Math.abs(a.x - this.webAnchorX) < 4) ||
        (activeTarget && Math.abs(a.x - activeTarget.x) < 4 && Math.abs(a.y - activeTarget.y) < 4);
      drawWebAnchor(ctx, a.x, a.y, Boolean(isTarget), colors.accent, colors.accent2);
    }

    // Rooftop platforms
    for (const r of this.roofs) {
      ctx.fillStyle = colors.roofFill;
      ctx.fillRect(Math.round(r.x), Math.round(r.y), Math.round(r.w), h - Math.round(r.y) + 20);
      ctx.fillStyle = colors.roofTop;
      ctx.fillRect(Math.round(r.x), Math.round(r.y), Math.round(r.w), 6);
      for (const win of r.windows) {
        if (!win.lit) continue;
        ctx.fillStyle = colors.windowLit;
        ctx.globalAlpha = 0.45;
        ctx.fillRect(Math.round(r.x + win.ox), Math.round(r.y + win.oy), 10, 14);
        ctx.globalAlpha = 1;
      }
    }

    // Tokens
    for (const t of this.tokens) {
      if (!t.collected) {
        drawSpiderToken(ctx, t.x, t.y, this.elapsed, colors.accent, colors.accent2);
      }
    }

    // Obstacles
    for (const o of this.obstacles) {
      drawObstacleSprite(ctx, o.kind, o.x, o.y, o.w, o.h, this.elapsed, colors.accent, colors.accent2);
    }

    // Web recoil snap-back line
    const handX = this.px + HERO_W - 2;
    const handY = this.py + 8;
    if (this.swingRecoil > 0) {
      const t = this.swingRecoil / 0.22;
      ctx.save();
      ctx.globalAlpha = t * 0.7;
      ctx.strokeStyle = colors.isLight ? "#14151b" : "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(handX + (this.recoilX - handX) * t * 0.55, handY + (this.recoilY - handY) * t * 0.55);
      ctx.stroke();
      ctx.restore();
    }

    // Active web shooting / attached pendulum line
    if (this.webState === "shooting" || this.webState === "attached") {
      const prog = this.webState === "shooting" ? this.webShootProgress : 1;
      const tipX = handX + (this.webAnchorX - handX) * prog;
      const tipY = handY + (this.webAnchorY - handY) * prog;

      ctx.save();
      // Main taut white web strand
      ctx.strokeStyle = colors.isLight ? "#14151b" : "#f3f1eb";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      // Thin electric-blue highlight strand
      ctx.strokeStyle = colors.accent2;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(handX, handY + 1);
      ctx.lineTo(tipX, tipY + 1);
      ctx.stroke();

      // Web tip splat
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(Math.round(tipX - 3), Math.round(tipY - 3), 6, 6);
      ctx.restore();
    }

    // Hero animation state selection (all 8 distinct states)
    let pose: HeroPose = "idle";
    let tilt = 0;
    if (this.phase === "gameover" || this.hitTimer > 0) {
      pose = "hit";
    } else if (this.phase === "menu") {
      pose = Math.floor(this.elapsed * 2) % 2 === 0 ? "idle" : "run1";
    } else if (this.webState === "shooting") {
      pose = "shoot";
    } else if (this.webState === "attached") {
      pose = "swing";
      // Dynamic rotation along swing rope angle
      const angle = Math.atan2(handY - this.webAnchorY, handX - this.webAnchorX);
      tilt = (angle - Math.PI / 2) * 0.45;
    } else if (!this.onGround) {
      pose = this.vy < 0 ? "jump" : "fall";
    } else if (this.landTimer > 0) {
      pose = "land";
    } else {
      pose = Math.floor(this.elapsed * 10) % 2 === 0 ? "run1" : "run2";
    }

    drawPixelHero(
      ctx,
      this.px,
      this.py,
      pose,
      {
        red: colors.accent,
        blue: colors.accent2,
        ink: "#0b0c12",
        eye: "#FFFFFF",
        web: "#FFFFFF",
      },
      tilt
    );

    // Particles
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, p.life * 2);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;

    // Comic action word callouts (THWIP!, SWING!)
    for (const c of this.callouts) {
      const alpha = Math.max(0, c.life / c.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "900 18px Impact, 'Arial Narrow Bold', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#0b0c12";
      ctx.fillText(c.text, Math.round(c.x) + 2, Math.round(c.y) + 2);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, Math.round(c.x), Math.round(c.y));
      ctx.restore();
    }

    ctx.restore();
  }

  private loop = (ts: number) => {
    const rawDt = (ts - this.lastTs) / 1000;
    this.lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, rawDt));

    this.update(dt);
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  };

  private onKeyDown = (e: KeyboardEvent) => {
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      if (this.phase === "playing") e.preventDefault();
    }
    this.keys.add(e.code);

    if (e.code === "KeyP" && (this.phase === "playing" || this.phase === "paused")) {
      if (this.phase === "playing") this.pauseGame();
      else this.resumeGame();
      return;
    }

    if (e.code === "KeyR" && (this.phase === "playing" || this.phase === "gameover" || this.phase === "paused")) {
      this.startGame();
      return;
    }

    if (this.phase === "playing") {
      if (e.code === "Space" || e.code === "ArrowUp") {
        this.triggerJump();
      } else if (e.code === "KeyW" && !e.repeat) {
        this.setSwingHold(true);
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
    if (e.code === "KeyW") {
      this.setSwingHold(false);
    }
  };

  private onVisibilityChange = () => {
    if (document.hidden && this.phase === "playing") {
      this.pauseGame();
    }
  };

  private bindEvents() {
    window.addEventListener("resize", this.resize, { passive: true });
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    document.addEventListener("visibilitychange", this.onVisibilityChange);
  }

  public destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.resize);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
  }
}

/**
 * Original 16-bit style pixel-art drawing routines for WEB-SLINGER: EARTH-616.
 * Crisp integer-scaled rectangles — zero copyrighted sprites or external image deps.
 */
export interface HeroPalette {
  red: string;
  blue: string;
  ink: string;
  eye: string;
  web: string;
}

export type HeroPose =
  | "idle"
  | "run1"
  | "run2"
  | "jump"
  | "shoot"
  | "swing"
  | "fall"
  | "land"
  | "hit";

export function drawPixelHero(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pose: HeroPose,
  palette: HeroPalette,
  tiltRad = 0
) {
  const px = 3; // crisp 3px pixel unit -> ~30×42px hero
  ctx.save();
  ctx.translate(Math.round(x + 15), Math.round(y + 21));

  if (tiltRad !== 0) {
    ctx.rotate(tiltRad);
  } else if (pose === "swing") {
    ctx.rotate(-0.28);
  } else if (pose === "jump") {
    ctx.rotate(-0.1);
  } else if (pose === "fall") {
    ctx.rotate(0.14);
  } else if (pose === "hit") {
    ctx.rotate(-0.45);
  }

  // Slight crouch offset for landing squash
  const yOff = pose === "land" ? 2 : 0;
  ctx.translate(-15, -21 + yOff);

  const rect = (gx: number, gy: number, gw: number, gh: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(gx * px, gy * px, gw * px, gh * px);
  };

  // Head silhouette & mask
  rect(2, 0, 6, 5, palette.ink);
  rect(3, 1, 4, 3, palette.red);
  rect(3, 0, 4, 1, palette.red);
  // Eyes (wide on hit, narrow on swing/shoot)
  if (pose === "hit") {
    rect(5, 1, 2, 2, palette.eye);
  } else {
    rect(5, 2, 2, 1, palette.eye);
  }

  // Torso
  rect(2, 4, 6, 5, palette.ink);
  rect(3, 5, 4, 3, palette.red);
  rect(2, 5, 1, 3, palette.blue);
  rect(7, 5, 1, 3, palette.blue);
  // Minimal dark chest emblem pixel
  rect(4, 6, 2, 1, palette.ink);

  // Arms per distinct state
  if (pose === "shoot") {
    // Extended shooting arm pointing up-forward
    rect(7, 3, 3, 2, palette.red);
    rect(9, 2, 2, 2, palette.red);
    rect(1, 5, 2, 3, palette.blue);
  } else if (pose === "swing") {
    // Reaching high to grip web line
    rect(7, 1, 2, 4, palette.red);
    rect(8, -1, 2, 2, palette.red);
    rect(0, 6, 2, 2, palette.blue);
  } else if (pose === "jump") {
    rect(7, 3, 2, 3, palette.red);
    rect(1, 4, 2, 3, palette.blue);
  } else if (pose === "fall") {
    rect(8, 2, 2, 3, palette.red);
    rect(0, 2, 2, 3, palette.blue);
  } else if (pose === "land") {
    rect(7, 6, 2, 3, palette.red);
    rect(1, 6, 2, 3, palette.blue);
  } else if (pose === "hit") {
    rect(8, 3, 2, 3, palette.red);
    rect(0, 4, 2, 3, palette.blue);
  } else if (pose === "run1") {
    rect(7, 5, 2, 3, palette.red);
    rect(1, 6, 2, 2, palette.blue);
  } else if (pose === "run2") {
    rect(1, 4, 2, 3, palette.red);
    rect(7, 6, 2, 2, palette.blue);
  } else {
    // idle
    rect(7, 5, 1, 4, palette.red);
    rect(2, 5, 1, 4, palette.blue);
  }

  // Legs per distinct state
  if (pose === "swing") {
    // Tucked forward arc swing pose
    rect(3, 9, 3, 2, palette.blue);
    rect(4, 11, 3, 2, palette.red);
    rect(6, 9, 2, 2, palette.blue);
    rect(7, 11, 2, 2, palette.red);
  } else if (pose === "jump" || pose === "shoot") {
    rect(2, 9, 2, 3, palette.blue);
    rect(1, 11, 2, 2, palette.red);
    rect(6, 9, 2, 3, palette.blue);
    rect(7, 11, 2, 2, palette.red);
  } else if (pose === "fall") {
    rect(2, 9, 2, 4, palette.blue);
    rect(2, 13, 2, 1, palette.red);
    rect(6, 9, 2, 3, palette.blue);
    rect(7, 12, 2, 2, palette.red);
  } else if (pose === "land") {
    // Wide crouched knees
    rect(1, 9, 3, 2, palette.blue);
    rect(1, 11, 3, 1, palette.red);
    rect(6, 9, 3, 2, palette.blue);
    rect(6, 11, 3, 1, palette.red);
  } else if (pose === "run1") {
    rect(2, 9, 2, 4, palette.blue);
    rect(1, 13, 3, 1, palette.red);
    rect(6, 9, 2, 3, palette.blue);
    rect(6, 12, 3, 2, palette.red);
  } else if (pose === "run2") {
    rect(3, 9, 2, 3, palette.blue);
    rect(2, 12, 3, 2, palette.red);
    rect(5, 9, 2, 4, palette.blue);
    rect(6, 13, 3, 1, palette.red);
  } else if (pose === "hit") {
    rect(1, 9, 2, 3, palette.blue);
    rect(0, 12, 2, 2, palette.red);
    rect(7, 9, 2, 3, palette.blue);
    rect(8, 12, 2, 2, palette.red);
  } else {
    // idle
    rect(2, 9, 2, 4, palette.blue);
    rect(2, 13, 2, 1, palette.red);
    rect(6, 9, 2, 4, palette.blue);
    rect(6, 13, 2, 1, palette.red);
  }

  ctx.restore();
}

/** Crisp circular pixel-art crescent moon (replaces boxy L-shape artifact). */
export function drawPixelMoon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  skyColor: string
) {
  ctx.save();
  // Soft retro halo
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.14;
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  // Clean crescent cutout
  ctx.fillStyle = skyColor;
  ctx.beginPath();
  ctx.arc(cx + radius * 0.42, cy - radius * 0.2, radius * 0.85, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWebAnchor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  targeted: boolean,
  accent: string,
  accent2: string
) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  ctx.save();
  // Vertical crane/cable tether extending to top of viewport
  ctx.fillStyle = targeted ? accent2 : "rgba(243,241,235,0.22)";
  ctx.fillRect(rx - 1, 0, 2, ry);
  // Anchor bracket box
  ctx.fillStyle = targeted ? accent : "#2c334a";
  ctx.fillRect(rx - 6, ry - 6, 12, 12);
  ctx.strokeStyle = targeted ? "#FFFFFF" : accent2;
  ctx.lineWidth = targeted ? 2 : 1.5;
  ctx.strokeRect(rx - 6, ry - 6, 12, 12);
  if (targeted) {
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rx - 11, ry - 11, 22, 22);
  }
  ctx.restore();
}

export function drawSpiderToken(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  accent: string,
  accent2: string
) {
  const bob = Math.sin(time * 5 + x * 0.05) * 4;
  const cx = Math.round(x);
  const cy = Math.round(y + bob);

  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(cx - 12, cy - 12, 24, 24);
  ctx.fillStyle = accent2;
  ctx.fillRect(cx - 8, cy - 10, 16, 20);
  ctx.fillRect(cx - 10, cy - 8, 20, 16);
  ctx.fillStyle = accent;
  ctx.fillRect(cx - 6, cy - 8, 12, 16);
  ctx.fillRect(cx - 8, cy - 6, 16, 12);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(cx - 2, cy - 4, 4, 8);
  ctx.fillRect(cx - 5, cy - 2, 10, 2);
  ctx.fillRect(cx - 4, cy + 2, 8, 2);
  ctx.restore();
}

export function drawBombSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  accent: string
) {
  const cx = Math.round(x);
  const cy = Math.round(y + Math.sin(time * 4 + x * 0.03) * 3);
  ctx.save();
  // Dark metallic body (original pumpkin-inspired hazard sphere)
  ctx.fillStyle = "#181a24";
  ctx.fillRect(cx - 10, cy - 8, 20, 16);
  ctx.fillRect(cx - 8, cy - 10, 16, 20);
  // Glowing orange/red ribs
  ctx.fillStyle = "#f97316";
  ctx.fillRect(cx - 8, cy - 6, 4, 12);
  ctx.fillRect(cx + 4, cy - 6, 4, 12);
  ctx.fillStyle = accent;
  ctx.fillRect(cx - 2, cy - 7, 4, 14);
  // Metallic rim
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(cx - 4, cy - 13, 8, 4);
  // Animated fuse spark
  const spark = Math.floor(time * 16) % 2 === 0;
  ctx.fillStyle = spark ? "#fde047" : "#ef4444";
  ctx.fillRect(cx - 2, cy - 18, spark ? 6 : 4, spark ? 6 : 4);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cx, cy - 16, 2, 2);
  ctx.restore();
}

export function drawGoblinGlider(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  hp: number,
  hitFlash: number,
  disabled: boolean
) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  ctx.save();
  if (disabled) {
    ctx.translate(rx, ry);
    ctx.rotate(Math.sin(time * 18) * 0.45 + 0.35);
    ctx.translate(-rx, -ry);
  }
  const flash = hitFlash > 0;
  // Mechanical glider wing silhouette
  ctx.fillStyle = flash ? "#ffffff" : "#475569";
  ctx.fillRect(rx - 28, ry + 8, 56, 8);
  ctx.fillRect(rx - 34, ry + 4, 12, 12);
  ctx.fillRect(rx + 22, ry + 4, 12, 12);
  // Thruster glow
  if (!disabled) {
    const flame = Math.floor(time * 20) % 2 === 0 ? 12 : 7;
    ctx.fillStyle = "#f97316";
    ctx.fillRect(rx + 28, ry + 9, flame, 6);
    ctx.fillStyle = "#fde047";
    ctx.fillRect(rx + 28, ry + 11, flame - 4, 2);
  }
  // Rider torso (purple tunic)
  ctx.fillStyle = flash ? "#ffffff" : "#7e22ce";
  ctx.fillRect(rx - 8, ry - 12, 16, 20);
  // Green masked head & pointed hood
  ctx.fillStyle = flash ? "#ffffff" : "#22c55e";
  ctx.fillRect(rx - 7, ry - 24, 14, 12);
  ctx.fillStyle = flash ? "#ffffff" : "#7e22ce";
  ctx.fillRect(rx - 6, ry - 28, 12, 5);
  ctx.fillRect(rx + 2, ry - 32, 8, 4);
  // Glowing yellow visor eyes
  ctx.fillStyle = "#fde047";
  ctx.fillRect(rx - 6, ry - 20, 4, 3);
  // Subtle HP pips when hp > 1
  if (hp > 1 && !disabled) {
    for (let i = 0; i < hp; i++) {
      ctx.fillStyle = "#22c55e";
      ctx.fillRect(rx - 8 + i * 9, ry - 38, 6, 3);
    }
  }
  ctx.restore();
}

export function drawObstacleSprite(
  ctx: CanvasRenderingContext2D,
  kind: "ac" | "tower" | "drone" | "barrier",
  x: number,
  y: number,
  w: number,
  h: number,
  time: number,
  accent: string,
  accent2: string
) {
  ctx.save();
  const rx = Math.round(x);
  const ry = Math.round(y);

  if (kind === "drone") {
    const hover = Math.sin(time * 6 + x * 0.04) * 5;
    const dy = Math.round(ry + hover);
    ctx.fillStyle = "#14161f";
    ctx.fillRect(rx, dy, w, h);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + 1, dy + 1, w - 2, h - 2);
    ctx.fillStyle = accent;
    ctx.fillRect(rx + 6, dy + Math.floor(h / 2) - 4, w - 12, 8);
    const blade = Math.sin(time * 32) > 0 ? 6 : 2;
    ctx.fillStyle = accent2;
    ctx.fillRect(rx - blade, dy - 4, w + blade * 2, 3);
  } else if (kind === "tower") {
    ctx.fillStyle = "#262938";
    ctx.fillRect(rx + 6, ry + 18, w - 12, h - 18);
    ctx.fillStyle = "#353a50";
    ctx.fillRect(rx, ry + 8, w, h - 28);
    ctx.fillStyle = accent;
    ctx.fillRect(rx + 4, ry + 2, w - 8, 8);
    ctx.fillRect(rx + 10, ry - 4, w - 20, 6);
    ctx.fillStyle = accent2;
    ctx.fillRect(rx + 2, ry + 20, w - 4, 4);
  } else if (kind === "ac") {
    ctx.fillStyle = "#2a2e3e";
    ctx.fillRect(rx, ry, w, h);
    ctx.strokeStyle = "#f3f1eb";
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + 1, ry + 1, w - 2, h - 2);
    ctx.fillStyle = "#101116";
    for (let i = 6; i < w - 6; i += 6) {
      ctx.fillRect(rx + i, ry + 8, 3, h - 16);
    }
    ctx.fillStyle = accent;
    ctx.fillRect(rx + 4, ry + 3, 8, 3);
  } else {
    ctx.fillStyle = "#1b1d28";
    ctx.fillRect(rx, ry, w, h);
    ctx.fillStyle = accent;
    for (let i = 0; i < w; i += 10) {
      ctx.fillRect(rx + i, ry + 4, 5, 10);
    }
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + 1, ry + 1, w - 2, h - 2);
  }
  ctx.restore();
}

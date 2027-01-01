/**
 * Zero-dependency Web Audio retro arcade sound synthesizer.
 * Unlocks safely on first user gesture and persists mute preference.
 */
class ArcadeAudio {
  private ctx: AudioContext | null = null;
  private muted = false;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this.muted = localStorage.getItem("earth616-arcade-muted") === "1";
      } catch {}
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("earth616-arcade-muted", this.muted ? "1" : "0");
      } catch {}
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    duration: number,
    gainPeak = 0.08
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public jump() {
    this.tone("square", 240, 560, 0.12, 0.06);
  }

  public web() {
    this.tone("sawtooth", 760, 190, 0.11, 0.055);
  }

  public token() {
    this.tone("square", 520, 880, 0.09, 0.06);
    setTimeout(() => this.tone("square", 880, 1180, 0.09, 0.05), 55);
  }

  public gameOver() {
    this.tone("sawtooth", 240, 75, 0.34, 0.09);
  }

  public achievement() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.tone("square", f, f * 1.02, 0.14, 0.05), i * 85);
    });
  }
}

export const arcadeAudio = new ArcadeAudio();

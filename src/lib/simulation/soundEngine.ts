// 🎧 soundEngine.ts
// SND-CORE-V1 — Audio minimal usando AudioContext (client-only)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  private ensureContext() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  // play a short tone
  private playTone(freq: number, duration = 0.35, type: OscillatorType = "sine", volume = 0.15) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  // Public API to play named echoes
  playEcho(event: "exp_gain" | "levelup_vida" | "levelup_alma") {
    switch (event) {
      case "exp_gain":
        this.playTone(880, 0.14, "triangle", 0.12);
        break;
      case "levelup_vida":
        this.playTone(440, 0.28, "square", 0.16);
        setTimeout(() => this.playTone(660, 0.28, "square", 0.14), 260);
        setTimeout(() => this.playTone(880, 0.42, "triangle", 0.12), 520);
        break;
      case "levelup_alma":
        this.playTone(1200, 0.36, "sine", 0.08);
        setTimeout(() => this.playTone(1400, 0.36, "sine", 0.08), 360);
        setTimeout(() => this.playTone(1600, 0.52, "sine", 0.06), 720);
        break;
    }
  }

  // enable/disable and suspend/resume to release resources
  async setEnabled(state: boolean) {
    this.enabled = state;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      if (!state && this.ctx.state !== 'suspended') {
        // suspend audio context to release resources
        await this.ctx.suspend();
      } else if (state && this.ctx.state === 'suspended') {
        // resume if previously suspended
        await this.ctx.resume();
      }
    } catch (e) {
      // ignore on browsers that don't fully support suspend/resume
      console.warn("soundEngine.setEnabled error:", e);
    }
  }

  isEnabled() {
    return this.enabled;
  }
}

export const soundEngine = new SoundEngine();

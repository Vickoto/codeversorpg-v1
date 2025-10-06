// 🎧 soundEngine.ts
// Simula sonidos usando AudioContext (no requiere archivos).
// Cada tipo de evento tiene su tono e intensidad propios.

class SoundEngine {
  private ctx: AudioContext | null = null;

  private ensureContext() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playTone(freq: number, duration = 0.4, type: OscillatorType = "sine") {
    this.ensureContext();
    if (!this.ctx) return;
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playEcho(event: string) {
    switch (event) {
      case "exp_gain":
        this.playTone(880, 0.15, "triangle");
        break;
      case "levelup_vida":
        this.playTone(440, 0.3, "square");
        setTimeout(() => this.playTone(660, 0.3, "square"), 300);
        setTimeout(() => this.playTone(880, 0.4, "triangle"), 600);
        break;
      case "levelup_alma":
        this.playTone(1200, 0.4, "sine");
        setTimeout(() => this.playTone(1400, 0.4, "sine"), 400);
        setTimeout(() => this.playTone(1600, 0.6, "sine"), 800);
        break;
    }
  }
}

export const soundEngine = new SoundEngine();

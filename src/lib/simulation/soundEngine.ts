// 🔊 soundEngine.ts — Módulo interno de ecos del Crisol
// No requiere internet ni librerías externas
// Usa la API nativa de AudioContext (Web Audio API)

type EchoType = "vida_dmg" | "vida_heal" | "alma" | "energia" | "exp";

class CrisolAudioEngine {
  private audioCtx: AudioContext | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.1) {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playEcho(type: EchoType) {
    switch (type) {
      case "vida_dmg":
        this.playTone(120, 0.2, "sine", 0.15);
        break;
      case "vida_heal":
        this.playTone(300, 0.3, "triangle", 0.1);
        this.playTone(400, 0.3, "triangle", 0.1);
        break;
      case "alma":
        this.playTone(220, 0.25, "sine", 0.08);
        break;
      case "energia":
        this.playTone(600, 0.15, "square", 0.1);
        break;
      case "exp":
        this.playTone(800, 0.1, "triangle", 0.05);
        this.playTone(1200, 0.1, "triangle", 0.05);
        break;
    }
  }
}

// Singleton
export const soundEngine = new CrisolAudioEngine();

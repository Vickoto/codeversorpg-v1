// 🎵 Motor Sonoro del Crisol - Versión 8-bit v2.1
// Genera pitidos y efectos retro al estilo NES / GameBoy
// Sin archivos externos, usa AudioContext nativo

export const soundEngine = {
  context: null as AudioContext | null,
  enabled: true,

  init() {
    if (typeof window === "undefined") return;
    if (!this.context) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.context = new AudioCtx();
      console.log("[Crisol] 🎶 Motor 8-bit inicializado");
    }
  },

  setEnabled(v: boolean) {
    this.enabled = v;
  },

  /**
   * Genera un sonido tipo 8-bit con frecuencia, duración y envolvente controlados
   */
  beep(
    freq = 440,
    duration = 0.15,
    type: OscillatorType = "square",
    volume = 0.15
  ) {
    if (!this.enabled) return;
    if (!this.context) this.init();
    const ctx = this.context!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Variación leve aleatoria del tono para hacerlo más “retro”
    const jitter = freq * (Math.random() * 0.04 - 0.02); // ±2%
    osc.frequency.setValueAtTime(freq + jitter, ctx.currentTime);

    osc.type = type;

    // Envelope (ataque y decaimiento)
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  },

  /**
   * Efectos predefinidos del Crisol
   */
  play(name: string) {
    if (!this.enabled) return;
    if (!this.context) this.init();

    switch (name) {
      case "exp_gain":
        this.beep(740, 0.08, "square", 0.12);
        setTimeout(() => this.beep(1100, 0.1, "square", 0.12), 90);
        break;

      case "level_up":
        this.beep(660, 0.1, "square", 0.15);
        setTimeout(() => this.beep(990, 0.1, "square", 0.15), 100);
        setTimeout(() => this.beep(1320, 0.18, "square", 0.15), 200);
        break;

      case "error":
        this.beep(220, 0.12, "sawtooth", 0.12);
        setTimeout(() => this.beep(160, 0.2, "sawtooth", 0.12), 100);
        break;

      case "alert":
        this.beep(880, 0.08, "triangle", 0.1);
        setTimeout(() => this.beep(880, 0.08, "triangle", 0.1), 120);
        break;

      case "click":
        this.beep(600, 0.05, "square", 0.08);
        break;

      default:
        this.beep(440, 0.1, "square", 0.1);
        break;
    }
  },

  /**
   * Detiene o apaga el contexto (por ejemplo, cuando el usuario pausa el Crisol)
   */
  async shutdown() {
    if (this.context && this.context.state !== "closed") {
      await this.context.close();
      this.context = null;
      console.log("[Crisol] 🔇 Motor 8-bit detenido");
    }
  },
};

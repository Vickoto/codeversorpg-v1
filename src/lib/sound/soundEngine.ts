
// 📂 src/lib/sound/soundEngine.ts
export const soundEngine = {
  context: null as AudioContext | null,
  buffers: {} as Record<string, AudioBuffer>,

  async init() {
    if (typeof window === "undefined") return;
    if (!this.context) {
      const AudioCtx =
        window.AudioContext || (window as any).webkitAudioContext;
      this.context = new AudioCtx();
      console.log("[Audio] Contexto iniciado");
      await this.loadDefaults();
    }
  },

  async loadDefaults() {
    if (!this.context) return;
    // 📦 Sonidos base (puedes reemplazar por rutas reales luego)
    const baseSounds = {
      exp_gain:
        "https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg",
      level_up:
        "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg",
      error:
        "https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg",
      alert: "https://actions.google.com/sounds/v1/alarms/beep_short.ogg",
    };

    for (const [name, url] of Object.entries(baseSounds)) {
      try {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        this.buffers[name] = await this.context!.decodeAudioData(arrayBuffer);
      } catch (e) {
        console.warn(`[Audio] No se pudo cargar: ${name}`, e);
      }
    }

    console.log("[Audio] Sonidos base cargados:", Object.keys(this.buffers));
  },

  play(name: string) {
    if (!this.context) {
      console.warn("[Audio] Contexto no inicializado. Llama a init() primero.");
      return;
    }
    const buffer = this.buffers[name];
    if (!buffer) {
      console.warn(`[Audio] Sonido no encontrado: ${name}`);
      return;
    }
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.context.destination);
    source.start(0);
  },
};

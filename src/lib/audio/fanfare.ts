// 🎵 fanfare.ts — versión temporal 8-bit (placeholder)
// Sustituible por el Artífice más adelante

let audioCtx: AudioContext | null = null;

export function playFanfare(type: "levelup" | "victory" = "levelup") {
  if (typeof window === "undefined") return; // Evita errores en SSR
  if (!audioCtx || audioCtx.state === 'closed') {
    try {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser");
      return;
    }
  }


  const now = audioCtx.currentTime;

  // Función generadora de nota 8-bit
  const playNote = (freq: number, duration: number, offset: number, type: OscillatorType = "square") => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + offset);
    gain.gain.setValueAtTime(0.15, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now + offset);
    osc.stop(now + offset + duration);
  };

  if (type === "levelup") {
    // Secuencia rápida tipo Zelda / FF victory
    const sequence = [523, 659, 784, 1046, 784, 1046]; // C5-E5-G5-C6
    sequence.forEach((f, i) => playNote(f, 0.12, i * 0.1));
  }

  if (type === "victory") {
    // Secuencia más larga de celebración
    const sequence = [392, 523, 659, 784, 988, 784, 659, 523];
    sequence.forEach((f, i) => playNote(f, 0.18, i * 0.15));
  }

  console.log(`🎶 fanfarria reproducida: ${type}`);
}

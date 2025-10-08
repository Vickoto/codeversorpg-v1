// 🎵 fanfare.ts — versión 8-bit v2.0
// Se añade el sonido de 'coin'.

let audioCtx: AudioContext | null = null;

export function playFanfare(type: "levelup" | "victory" | "coin" = "levelup") {
  if (typeof window === "undefined") return;
  if (!audioCtx || audioCtx.state === 'closed') {
    try {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser");
      return;
    }
  }

  const now = audioCtx.currentTime;

  const playNote = (freq: number, duration: number, offset: number, type: OscillatorType = "square", volume = 0.15) => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + offset);
    gain.gain.setValueAtTime(0, now + offset);
    gain.gain.linearRampToValueAtTime(volume, now + offset + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now + offset);
    osc.stop(now + offset + duration);
  };

  if (type === "levelup") {
    const sequence = [523, 659, 784, 1046, 784, 1046];
    sequence.forEach((f, i) => playNote(f, 0.12, i * 0.1));
  }

  if (type === "victory") {
    const sequence = [392, 523, 659, 784, 988, 784, 659, 523];
    sequence.forEach((f, i) => playNote(f, 0.18, i * 0.15));
  }

  if (type === "coin") {
    playNote(1046, 0.1, 0, 'sine', 0.1);
    playNote(1396, 0.1, 0.05, 'sine', 0.08);
  }
}

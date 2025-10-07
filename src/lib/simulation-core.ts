
"use client";

import { deepCopy } from "@/lib/utils";

type Stats = {
  levelVida: number;
  levelAlma: number;
  expVida: number;
  expAlma: number;
  expMaxVida: number;
  expMaxAlma: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
};

let snapshot: Stats = {
  levelVida: 1,
  levelAlma: 1,
  expVida: 0,
  expAlma: 0,
  expMaxVida: 100,
  expMaxAlma: 100,
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
};

// 🧠 Suscriptores del motor
const listeners = new Set<(s: Stats) => void>();

export function getSnapshot(): Stats {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Stats) => void) {
  listeners.add(callback);
  callback(getSnapshot());
  return () => listeners.delete(callback);
}

// 💓 Ciclo principal del Crisol
let isLoopRunning = false;
export function startSimulationLoop() {
  if (isLoopRunning) return;
  isLoopRunning = true;

  setInterval(() => {
    const updated = deepCopy(snapshot);

    // 🔄 EXP progresiva
    updated.expVida += Math.random() * 2.5;
    updated.expAlma += Math.random() * 2.0;

    // ⬆️ Subida de nivel
    if (updated.expVida >= updated.expMaxVida) {
      updated.levelVida++;
      updated.expVida = 0;
      console.log("✨ Nivel de Vida aumentado:", updated.levelVida);
    }

    if (updated.expAlma >= updated.expMaxAlma) {
      updated.levelAlma++;
      updated.expAlma = 0;
      console.log("🌌 Nivel de Alma aumentado:", updated.levelAlma);
    }

    // ♻️ Regeneración natural
    updated.hp = Math.min(updated.maxHp, updated.hp + Math.random() * 1.5);
    updated.mp = Math.min(updated.maxMp, updated.mp + Math.random() * 1.2);

    snapshot = updated;
    for (const l of listeners) l(getSnapshot());
  }, 1000);
}

// ⚙️ Auto-inicio del motor
if (typeof window !== 'undefined') {
    startSimulationLoop();
}

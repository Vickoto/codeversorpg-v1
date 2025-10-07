import { deepCopy } from "../utils";

export type Stats = {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  expVida: number;
  expAlma: number;
  levelVida: number;
  levelAlma: number;
};

let snapshot: Stats = {
  hp: 100,
  maxHp: 100,
  mp: 100,
  maxMp: 100,
  expVida: 0,
  expAlma: 0,
  levelVida: 1,
  levelAlma: 1,
};

let listeners: ((s: Stats) => void)[] = [];

export function getSnapshot(): Stats {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Stats) => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((fn) => fn !== callback);
  };
}

export function tickSimulation() {
  const updated = deepCopy(snapshot);

  // ⚙️ Progresión de experiencia
  updated.expVida += Math.random() * 2.4;
  updated.expAlma += Math.random() * 1.8;

  // 🌟 Subida de nivel automática
  if (updated.expVida >= 100) {
    updated.expVida -= 100;
    updated.levelVida += 1;
    // Aquí puede ir el sonido de nivel
  }
  if (updated.expAlma >= 100) {
    updated.expAlma -= 100;
    updated.levelAlma += 1;
    // Aquí puede ir el sonido de nivel
  }

  // 🔋 Simulación simple de recursos
  updated.hp = Math.min(updated.maxHp, updated.hp + Math.random() * 0.4);
  updated.mp = Math.min(updated.maxMp, updated.mp + Math.random() * 0.6);

  snapshot = updated;
  listeners.forEach((fn) => fn(deepCopy(snapshot)));
}

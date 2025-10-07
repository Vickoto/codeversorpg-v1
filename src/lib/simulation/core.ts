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
  cycle: number;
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
  cycle: 0,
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
  const gainVida = Math.random() * 2.4;
  const gainAlma = Math.random() * 1.8;
  updated.expVida += gainVida;
  updated.expAlma += gainAlma;

  // 🌟 Subida de nivel automática
  if (updated.expVida >= 100) {
    updated.expVida -= 100;
    updated.levelVida += 1;
  }
  if (updated.expAlma >= 100) {
    updated.expAlma -= 100;
    updated.levelAlma += 1;
  }

  // 🔋 Simulación simple de recursos
  updated.hp = Math.min(updated.maxHp, updated.hp + Math.random() * 0.4);
  updated.mp = Math.min(updated.maxMp, updated.mp + Math.random() * 0.6);

  updated.cycle += 1;

  snapshot = updated;
  listeners.forEach((fn) => fn(deepCopy(snapshot)));

  // ⚡ Disparo visual (solo EXP): notificación para partículas
  if (gainVida > 0 || gainAlma > 0) {
    document.dispatchEvent(new CustomEvent("expGain", { detail: { vida: gainVida, alma: gainAlma } }));
  }
}

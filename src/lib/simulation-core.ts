// 🧠 Core de simulación universal del Crisol
// Corrige: tickSimulation no detectado por Next.js (export estable)

import { deepCopy } from "./utils";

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

// 🔹 Exportación pura y garantizada
export function getSnapshot(): Stats {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Stats) => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((fn) => fn !== callback);
  };
}

// 🔧 ⚙️ Exportación explícita para evitar cache o shadowing
export function tickSimulation(): void {
  const updated = deepCopy(snapshot);

  // ⚔️ Lógica básica de simulación
  updated.expVida += Math.random() * 2.4;
  updated.expAlma += Math.random() * 1.8;

  if (updated.expVida >= 100) {
    updated.expVida -= 100;
    updated.levelVida += 1;
    console.log(`🔸 Nivel de Vida ↑ ${updated.levelVida}`);
  }

  if (updated.expAlma >= 100) {
    updated.expAlma -= 100;
    updated.levelAlma += 1;
    console.log(`🔮 Nivel de Alma ↑ ${updated.levelAlma}`);
  }

  updated.hp = Math.min(updated.maxHp, updated.hp + Math.random() * 0.4);
  updated.mp = Math.min(updated.maxMp, updated.mp + Math.random() * 0.6);

  snapshot = updated;
  listeners.forEach((fn) => fn(deepCopy(snapshot)));
}

// 🚨 Diagnóstico opcional (ayuda al Artífice)
if (typeof tickSimulation !== "function") {
  console.error("❌ tickSimulation no está siendo exportada correctamente.");
}
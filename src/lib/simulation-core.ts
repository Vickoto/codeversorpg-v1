// 🧠 Core de simulación universal del Crisol
// Corrige: tickSimulation no detectado por Next.js (export estable)

import { deepCopy } from "./utils";

export type Snapshot = {
  HP: { current: number; max: number };
  MP: { current: number; max: number };
  EXP_Life: { current: number; level: number };
  EXP_Job: { current: number; level: number };
};

let snapshot: Snapshot = {
  HP: { current: 100, max: 100 },
  MP: { current: 100, max: 100 },
  EXP_Life: { current: 0, level: 1 },
  EXP_Job: { current: 0, level: 1 },
};

let listeners: ((s: Snapshot) => void)[] = [];

// 🔹 Exportación pura y garantizada
export function getSnapshot(): Snapshot {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Snapshot) => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((fn) => fn !== callback);
  };
}

// 🔧 ⚙️ Exportación explícita para evitar cache o shadowing
export function tickSimulation(): void {
  const updated = deepCopy(snapshot);

  // ⚔️ Lógica básica de simulación
  updated.EXP_Life.current += Math.random() * 2.4;
  updated.EXP_Job.current += Math.random() * 1.8;

  if (updated.EXP_Life.current >= 100) {
    updated.EXP_Life.current -= 100;
    updated.EXP_Life.level += 1;
    console.log(`🔸 Nivel de Vida ↑ ${updated.EXP_Life.level}`);
  }

  if (updated.EXP_Job.current >= 100) {
    updated.EXP_Job.current -= 100;
    updated.EXP_Job.level += 1;
    console.log(`🔮 Nivel de Alma ↑ ${updated.EXP_Job.level}`);
  }

  updated.HP.current = Math.min(updated.HP.max, updated.HP.current + Math.random() * 0.4);
  updated.MP.current = Math.min(updated.MP.max, updated.MP.current + Math.random() * 0.6);

  snapshot = updated;
  listeners.forEach((fn) => fn(deepCopy(snapshot)));

  // ⚡ Disparo visual (solo EXP): notificación para partículas
  const gainVida = Math.random() * 2.4;
  const gainAlma = Math.random() * 1.8;
  if (gainVida > 0 || gainAlma > 0) {
    document.dispatchEvent(new CustomEvent("expGain", { detail: { vida: gainVida, alma: gainAlma } }));
  }
}

// 🚨 Diagnóstico opcional (ayuda al Artífice)
if (typeof tickSimulation !== "function") {
  console.error("❌ tickSimulation no está siendo exportada correctamente.");
}

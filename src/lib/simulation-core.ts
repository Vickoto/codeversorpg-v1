import mitt from "mitt";
import { deepCopy } from "./utils/deepCopy";

// 🧠 Emisor de eventos del Crisol
export const simulationCore = mitt<{
  snapshotUpdated: any;
}>();

// 📦 Estado interno del Crisol
let internalSnapshot: any = {
  cycle: 0,
  stats: {
    hp: 100,
    mp: 80,
    energy: 50,
    maxHp: 100,
    maxMp: 100,
    maxEnergy: 100,
    expHp: 0,
    expMp: 0,
    expEnergy: 0,
  },
};

// 🔁 Pulso vital del Crisol
export function startCrisolPulse() {
  setInterval(() => {
    internalSnapshot.cycle++;
    // Simulación: pequeñas variaciones
    internalSnapshot.stats.hp = Math.max(0, Math.min(100, internalSnapshot.stats.hp - Math.random() * 2 + 1));
    internalSnapshot.stats.mp = Math.max(0, Math.min(100, internalSnapshot.stats.mp - Math.random() * 1.5 + 0.5));
    internalSnapshot.stats.energy = Math.max(0, Math.min(100, internalSnapshot.stats.energy - Math.random() * 1 + 0.5));

    // Emitir nuevo estado
    simulationCore.emit("snapshotUpdated", deepCopy(internalSnapshot));
  }, 1200);
}

// 🪄 Método de acceso a snapshot actual
export function getCurrentSnapshot() {
  return deepCopy(internalSnapshot);
}

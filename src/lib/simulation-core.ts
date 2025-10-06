// src/lib/simulation-core.ts
// ──────────────────────────────────────────────────────────────
// Corazón del Crisol: maneja los pulsos de snapshot entre motor y HUD.

import mitt from "mitt";
import { deepCopy } from "./utils/deepCopy";

type SimulationEvents = {
  snapshotUpdated: any;
};

const emitter = mitt<SimulationEvents>();
let internalSnapshot: any = {};

// 🟢 Emite un nuevo snapshot a todos los subscriptores
export const emitSnapshot = (snapshot: any) => {
  internalSnapshot = snapshot;
  emitter.emit("snapshotUpdated", deepCopy(internalSnapshot));
};

// 🔵 Permite que componentes como el HUD escuchen los cambios
export const onSnapshot = (callback: (data: any) => void) => {
  emitter.on("snapshotUpdated", callback);
  return () => emitter.off("snapshotUpdated", callback);
};

// 🪄 Método de acceso a snapshot actual
export const getCurrentSnapshot = () => {
    return deepCopy(internalSnapshot);
}

// 🚀 Inicializa el estado del núcleo
export const init = (initialState: any) => {
    internalSnapshot = deepCopy(initialState);
}

// ⚙️ El motor real de actualización
export const update = () => {
    internalSnapshot.cycle = (internalSnapshot.cycle || 0) + 1;
    
    // Simulación: pequeñas variaciones
    if (internalSnapshot.stats) {
        internalSnapshot.stats.hp = Math.max(0, Math.min(internalSnapshot.stats.maxHp, internalSnapshot.stats.hp - Math.random() * 2 + 1));
        internalSnapshot.stats.mp = Math.max(0, Math.min(internalSnapshot.stats.maxMp, internalSnapshot.stats.mp - Math.random() * 1.5 + 0.5));
        internalSnapshot.stats.energy = Math.max(0, Math.min(internalSnapshot.stats.maxEnergy, internalSnapshot.stats.energy - Math.random() * 1 + 0.5));
    }
}


export const simulationCore = {
    on: emitter.on,
    off: emitter.off,
    emit: emitter.emit,
    init,
    update,
    getSnapshot: getCurrentSnapshot,
};

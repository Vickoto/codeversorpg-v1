
// src/lib/simulation-core.ts
// ──────────────────────────────────────────────────────────────
// Corazón del Crisol: maneja los pulsos de snapshot entre motor y HUD.
// v3.1: Unificado para usar deepCopy, purgando la referencia a deepClone.

import mitt from "mitt";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "./data/test/mock_soul";
import { recalculateStats } from "./training/recalculateStats";
import type { SimulationSnapshot } from "./simulation-types";


type SimulationEvents = {
  snapshotUpdated: SimulationSnapshot;
  log: string; // Para eventos de diagnóstico
};

const emitter = mitt<SimulationEvents>();
let internalSnapshot: SimulationSnapshot | null = null;
let loop: NodeJS.Timeout | null = null;

// 🚀 Inicializa el estado del núcleo
export const init = (initialState: SimulationSnapshot) => {
  internalSnapshot = deepCopy(initialState);
  if (internalSnapshot) internalSnapshot.running = false;
};

// 🔵 Permite que componentes como el HUD escuchen los cambios
export const onSnapshot = (callback: (data: SimulationSnapshot) => void) => {
  emitter.on("snapshotUpdated", callback);
  return () => emitter.off("snapshotUpdated", callback);
};

// 🪄 Método de acceso a snapshot actual
export const getSnapshot = (): SimulationSnapshot | null => {
    return internalSnapshot ? deepCopy(internalSnapshot) : null;
}

// 🧠 Actualiza el estado interno con una copia profunda
export const updateSnapshot = (newState: SimulationSnapshot) => {
  internalSnapshot = deepCopy(newState);
  emitter.emit("snapshotUpdated", deepCopy(internalSnapshot));
};


// ⚙️ El motor real de actualización
export const update = () => {
    if (!internalSnapshot) return;
    internalSnapshot = recalculateStats(internalSnapshot, (internalSnapshot.cycle || 0) + 1);
    emitter.emit("snapshotUpdated", deepCopy(internalSnapshot));
}

// --- Métodos de Control del Bucle ---
export const start = () => {
    if (loop) return; // Ya está corriendo
    if (internalSnapshot) internalSnapshot.running = true;
    loop = setInterval(update, 1200);
}

export const stop = () => {
    if (loop) {
        clearInterval(loop);
        loop = null;
    }
    if (internalSnapshot) {
        internalSnapshot.running = false;
        emitter.emit("snapshotUpdated", deepCopy(internalSnapshot)); // Notifica el estado de pausa
    }
}

export const reset = () => {
    stop();
    init(mock_soul);
    emitter.emit("snapshotUpdated", deepCopy(internalSnapshot!));
}

export const simulationCore = {
    on: emitter.on,
    off: emitter.off,
    emit: emitter.emit,
    init,
    update,
    getSnapshot,
    start,
    stop,
    reset,
};


// src/lib/simulation-core.ts
// ──────────────────────────────────────────────────────────────
// Corazón del Crisol: maneja los pulsos de snapshot entre motor y HUD.
// v2.0: Se añaden métodos de control de ciclo (start, stop, reset).

import mitt from "mitt";
import { deepClone } from "./utils/deepCopy";
import { mock_soul } from "./data/test/mock_soul";
import { recalculateStats } from "./training/recalculateStats";
import type { SimulationSnapshot } from "./simulation-types";


type SimulationEvents = {
  snapshotUpdated: any;
  log: string; // Para eventos de diagnóstico
};

const emitter = mitt<SimulationEvents>();
let internalSnapshot: SimulationSnapshot | null = null;
let loop: NodeJS.Timeout | null = null;

// 🟢 Emite un nuevo snapshot a todos los subscriptores
export const emitSnapshot = (snapshot: SimulationSnapshot | null) => {
  internalSnapshot = snapshot;
  emitter.emit("snapshotUpdated", deepClone(internalSnapshot));
};

// 🔵 Permite que componentes como el HUD escuchen los cambios
export const onSnapshot = (callback: (data: any) => void) => {
  emitter.on("snapshotUpdated", callback);
  return () => emitter.off("snapshotUpdated", callback);
};

// 🪄 Método de acceso a snapshot actual
export const getCurrentSnapshot = (): SimulationSnapshot | null => {
    return deepClone(internalSnapshot);
}

// 🚀 Inicializa el estado del núcleo
export const init = (initialState: SimulationSnapshot) => {
    internalSnapshot = deepClone(initialState);
    internalSnapshot.running = false;
}

// ⚙️ El motor real de actualización
export const update = () => {
    if (!internalSnapshot) return;
    internalSnapshot = recalculateStats(internalSnapshot, (internalSnapshot.cycle || 0) + 1);
    emitSnapshot(internalSnapshot);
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
        emitSnapshot(internalSnapshot); // Notifica el estado de pausa
    }
}

export const reset = () => {
    stop();
    init(mock_soul);
    emitSnapshot(internalSnapshot);
}

export const simulationCore = {
    on: emitter.on,
    off: emitter.off,
    emit: emitter.emit,
    init,
    update,
    getSnapshot: getCurrentSnapshot,
    start,
    stop,
    reset,
};

// src/lib/simulation-core.ts
// ──────────────────────────────────────────────────────────────
// Corazón del Crisol: maneja los pulsos de snapshot entre motor y HUD.
// v2.0: Se añaden métodos de control de ciclo (start, stop, reset).

import mitt from "mitt";
import { deepCopy } from "./utils/deepCopy";
import { mock_soul } from "./data/test/mock_soul";
import { recalculateStats } from "./training/recalculateStats";


type SimulationEvents = {
  snapshotUpdated: any;
  log: string; // Para eventos de diagnóstico
};

const emitter = mitt<SimulationEvents>();
let internalSnapshot: any = {};
let loop: NodeJS.Timeout | null = null;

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
    internalSnapshot.running = false;
}

// ⚙️ El motor real de actualización
export const update = () => {
    internalSnapshot = recalculateStats(internalSnapshot, (internalSnapshot.cycle || 0) + 1);
    emitSnapshot(internalSnapshot);
}

// --- Métodos de Control del Bucle ---
export const start = () => {
    if (loop) return; // Ya está corriendo
    internalSnapshot.running = true;
    loop = setInterval(update, 1200);
}

export const stop = () => {
    if (loop) {
        clearInterval(loop);
        loop = null;
    }
    internalSnapshot.running = false;
    emitSnapshot(internalSnapshot); // Notifica el estado de pausa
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

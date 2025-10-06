/**
 * @fileOverview Corazón del Crisol (v15.9 - Núcleo Unificado).
 * Restaura el núcleo de simulación con un diseño funcional y seguro,
 * exportando un único objeto que agrupa todas las funciones.
 */
import { deepCopy } from "@/lib/utils/deepCopy";
import type { SimulationSnapshot } from "./simulation-types";
import { mock_soul } from "./data/test/mock_soul";

let internalSnapshot: SimulationSnapshot | null = null;
let listeners: ((snapshot: SimulationSnapshot | null) => void)[] = [];

function emitChange() {
  for (const listener of listeners) {
    listener(getSnapshot());
  }
}

// 🧠 Inicializa el estado del núcleo
function init(initialState: SimulationSnapshot) {
  internalSnapshot = deepCopy(initialState);
  if (internalSnapshot) {
      internalSnapshot.running = false;
  }
  emitChange();
}

// 🔄 Actualiza el snapshot interno
function updateSnapshot(newSnapshot: SimulationSnapshot) {
  if (!internalSnapshot) return;
  internalSnapshot = deepCopy(newSnapshot);
  emitChange();
}

// 📤 Obtiene el snapshot actual
function getSnapshot(): SimulationSnapshot | null {
  if (!internalSnapshot) return null;
  return deepCopy(internalSnapshot);
}

// 🔁 Reinicia el estado del Crisol
function reset() {
  internalSnapshot = deepCopy(mock_soul);
   if (internalSnapshot) {
      internalSnapshot.running = false;
  }
  emitChange();
}

function start() {
    if (internalSnapshot) internalSnapshot.running = true;
    emitChange();
}

function stop() {
    if (internalSnapshot) internalSnapshot.running = false;
    emitChange();
}


function on(event: 'snapshotUpdated', callback: (snapshot: SimulationSnapshot | null) => void) {
    listeners.push(callback);
}

function off(event: 'snapshotUpdated', callback: (snapshot: SimulationSnapshot | null) => void) {
    listeners = listeners.filter(l => l !== callback);
}

function emit(event: 'log', message: string) {
    console.log(message);
    // En el futuro, podría integrarse con un panel de diagnóstico.
}


// ⚙️ Exporta un único núcleo de simulación
export const simulationCore = {
  init,
  updateSnapshot,
  getSnapshot,
  reset,
  start,
  stop,
  on,
  off,
  emit,
};

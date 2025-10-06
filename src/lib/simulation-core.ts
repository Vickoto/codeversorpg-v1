
// src/lib/simulation-core.ts
// ──────────────────────────────────────────────────────────────
// Corazón del Crisol: maneja los pulsos de snapshot entre motor y HUD.
// v15.5: Re-forjado a un sistema de funciones puras para máxima estabilidad.

import { deepCopy } from "@/lib/utils/deepCopy";
import { SimulationSnapshot } from "./simulation-types";
import { mock_soul } from "./data/test/mock_soul";

// 🧠 Estado interno del Crisol (nunca se exporta directamente)
let internalSnapshot: SimulationSnapshot | null = null;

// 🚀 Inicializa el núcleo con un estado base
export function init(initialState: SimulationSnapshot) {
  internalSnapshot = deepCopy(initialState);
  if (internalSnapshot) {
    internalSnapshot.running = false;
  }
}

// 🪞 Devuelve una copia segura del estado actual
export function getSnapshot(): SimulationSnapshot | null {
  if (!internalSnapshot) return null;
  return deepCopy(internalSnapshot);
}

// 🧩 Actualiza el estado del Crisol con una nueva versión
export function updateSnapshot(newSnapshot: SimulationSnapshot) {
  if (!internalSnapshot) return;
  internalSnapshot = deepCopy(newSnapshot);
}

// 🔁 Reinicia el estado del Crisol
export function reset() {
  internalSnapshot = deepCopy(mock_soul);
   if (internalSnapshot) {
    internalSnapshot.running = false;
  }
}

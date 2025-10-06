/**
 * ────────────────────────────────────────────────
 *  🔱 Codeverso - Corazón del Crisol de Pruebas
 *  Archivo: src/lib/simulation-core.ts
 * ────────────────────────────────────────────────
 *  Este módulo actúa como el núcleo central del Crisol.
 *  Emite latidos (snapshots) y mantiene un estado compartido.
 *  "Nada entra, nada sale": todo pasa a través del bus interno.
 *  v2.0: Se unifican los nombres de las propiedades de estado (`hp` -> `current`, `mp` -> `current`).
 */

import mitt from "mitt";
import { deepClone } from "./utils/deepCopy";

/** ────────────────────────────────────────────────
 * Tipos de eventos emitidos por el Corazón
 * ──────────────────────────────────────────────── */
export type SimulationEvents = {
  snapshotUpdated: SimulationSnapshot;
  cycleTick: number;
  reset: void;
};

/** Tipo genérico del snapshot del Crisol */
export interface SimulationSnapshot {
  cycle: number;
  vida: {
    level: number;
    exp: number;
    maxExp: number;
    current: number;
    max: number;
  };
  alma: {
    level: number;
    exp: number;
    maxExp: number;
    current: number;
    max: number;
  };
  energia?: {
    current: number;
    max: number;
  };
  [key: string]: any;
}

/** ────────────────────────────────────────────────
 *  Singleton del emisor de eventos
 * ──────────────────────────────────────────────── */
const emitter = mitt<SimulationEvents>();

/** Último snapshot registrado (clon seguro) */
let currentSnapshot: SimulationSnapshot | null = null;

/** Emite un nuevo snapshot (profundamente clonado) */
export function emitSnapshot(snapshot: SimulationSnapshot) {
  currentSnapshot = deepClone(snapshot);
  emitter.emit("snapshotUpdated", currentSnapshot);
}

/** Emite el número de ciclo actual */
export function emitCycleTick(cycle: number) {
  emitter.emit("cycleTick", cycle);
}

/** Devuelve el snapshot actual (sin riesgo de mutación) */
export function getCurrentSnapshot(): SimulationSnapshot | null {
  return currentSnapshot ? deepClone(currentSnapshot) : null;
}

/** Reinicia el estado interno del Corazón */
export function resetSimulationCore() {
  currentSnapshot = null;
  emitter.emit("reset");
}

/** Exportación del emisor para suscripción desde los hooks */
export const simulationCore = emitter;

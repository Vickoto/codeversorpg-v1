/**
 * ────────────────────────────────────────────────
 *  🔱 Codeverso - Corazón del Crisol de Pruebas
 *  Archivo: src/lib/simulation-core.ts
 * ────────────────────────────────────────────────
 *  Este módulo actúa como el núcleo central del Crisol.
 *  Emite latidos (snapshots) y mantiene un estado compartido.
 *  "Nada entra, nada sale": todo pasa a través del bus interno.
 */

import mitt from "mitt";

type SimulationEvents = {
  snapshot: { snapshot: any; cycle: number };
};

const emitter = mitt<SimulationEvents>();

// 🟢 Emite un nuevo snapshot a todos los subscriptores
export const emitSnapshot = (snapshot: any, cycle: number) => {
  emitter.emit("snapshot", { snapshot, cycle });
};

// 🔵 Permite que componentes como el HUD escuchen los cambios
export const onSnapshot = (callback: (data: SimulationEvents["snapshot"]) => void) => {
  emitter.on("snapshot", callback);
  return () => emitter.off("snapshot", callback);
};

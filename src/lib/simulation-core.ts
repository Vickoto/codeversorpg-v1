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

export type SimulationSnapshot = {
    cycle: number;
    vida: {
        nivel: number;
        exp: number;
        maxExp: number;
        current: number;
        max: number;
    };
    alma: {
        nivel: number;
        exp: number;
        maxExp: number;
        current: number;
        max: number;
    };
    energia: {
        current: number;
        max: number;
    };
    character: any;
};


type SimulationEvents = {
  snapshot: { snapshot: SimulationSnapshot; cycle: number };
};

const emitter = mitt<SimulationEvents>();

// 🟢 Emite un nuevo snapshot a todos los subscriptores
export const emitSnapshot = (snapshot: SimulationSnapshot, cycle: number) => {
  emitter.emit("snapshot", { snapshot, cycle });
};

// 🔵 Permite que componentes como el HUD escuchen los cambios
export const onSnapshot = (callback: (data: SimulationEvents["snapshot"]) => void) => {
  emitter.on("snapshot", callback);
  return () => emitter.off("snapshot", callback);
};

/**
 * ────────────────────────────────────────────────
 *  💫 Codeverso - Hook de Sincronización del Crisol
 *  Archivo: src/hooks/useSimulation.ts
 * ────────────────────────────────────────────────
 *  Escucha los latidos del Corazón del Crisol (simulation-core)
 *  y actualiza los snapshots para el HUD y los paneles.
 */

"use client";

import { useEffect, useState } from "react";
import { simulationCore, getCurrentSnapshot } from "@/lib/simulation-core";
import type { SimulationSnapshot } from "@/lib/simulation-core";

export function useSimulation() {
  // Estado interno reactivo del snapshot y ciclo
  const [snapshot, setSnapshot] = useState<SimulationSnapshot | null>(null);
  const [cycle, setCycle] = useState<number>(0);

  useEffect(() => {
    // Inicializar con el último snapshot conocido (si existe)
    const initial = getCurrentSnapshot();
    if (initial) {
      setSnapshot(initial);
      setCycle(initial.cycle ?? 0);
    }

    // ─────────────── Suscripción a eventos ───────────────
    const handleSnapshot = (newSnapshot: SimulationSnapshot) => {
      setSnapshot(newSnapshot);
      setCycle(newSnapshot.cycle ?? cycle + 1);
    };

    const handleCycleTick = (newCycle: number) => setCycle(newCycle);

    const handleReset = () => {
      setSnapshot(null);
      setCycle(0);
    };

    simulationCore.on("snapshotUpdated", handleSnapshot);
    simulationCore.on("cycleTick", handleCycleTick);
    simulationCore.on("reset", handleReset);

    // Limpieza al desmontar
    return () => {
      simulationCore.off("snapshotUpdated", handleSnapshot);
      simulationCore.off("cycleTick", handleCycleTick);
      simulationCore.off("reset", handleReset);
    };
  }, []);

  // Devuelve los datos listos para el HUD o paneles
  return { snapshot, cycle };
}

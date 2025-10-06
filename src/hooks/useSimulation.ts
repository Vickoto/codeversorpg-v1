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
import { onSnapshot, type SimulationSnapshot } from "@/lib/simulation-core";

export function useSimulation() {
  // Estado interno reactivo del snapshot y ciclo
  const [snapshot, setSnapshot] = useState<SimulationSnapshot | null>(null);
  const [cycle, setCycle] = useState<number>(0);

  useEffect(() => {
    // ─────────────── Suscripción a eventos ───────────────
    const unsubscribe = onSnapshot((data) => {
        setSnapshot(data.snapshot);
        setCycle(data.cycle);
    });

    // Limpieza al desmontar
    return () => unsubscribe();
  }, []);

  // Devuelve los datos listos para el HUD o paneles
  return { snapshot, cycle };
}

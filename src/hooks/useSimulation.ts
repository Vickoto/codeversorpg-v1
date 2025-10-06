"use client";

import { useEffect, useState } from "react";
import { simulationCore, getCurrentSnapshot, startCrisolPulse } from "@/lib/simulation-core";

// 🎛️ Hook principal del HUD — escucha el Corazón del Crisol
export function useSimulation() {
  const [snapshot, setSnapshot] = useState<any>(getCurrentSnapshot());

  useEffect(() => {
    const handleUpdate = (newSnapshot: any) => setSnapshot(newSnapshot);

    // Conectarse al flujo del Crisol
    simulationCore.on("snapshotUpdated", handleUpdate);

    // Iniciar pulso si no está activo
    startCrisolPulse();

    // Limpieza al desconectarse
    return () => simulationCore.off("snapshotUpdated", handleUpdate);
  }, []);

  return snapshot;
}

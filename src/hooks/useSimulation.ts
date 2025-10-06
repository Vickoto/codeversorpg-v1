
"use client";
import { useEffect, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";
import type { SimulationSnapshot } from "@/lib/simulation-types";

export function useSimulation() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot | null>(() => simulationCore.getSnapshot());

  useEffect(() => {
    const handleSnapshot = (newSnapshot: SimulationSnapshot | null) => {
      setSnapshot(newSnapshot);
    };

    simulationCore.on("snapshotUpdated", handleSnapshot);
    
    // Sincronización inicial por si el hook se monta tarde
    handleSnapshot(simulationCore.getSnapshot());

    return () => simulationCore.off("snapshotUpdated", handleSnapshot);
  }, []);

  return snapshot;
}

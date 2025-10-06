
// src/hooks/useTrainingLoop.ts
import { useEffect, useRef, useState } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";
import { simulationCore } from "@/lib/simulation-core";
import { recalculateStats } from "@/lib/training/recalculateStats";
import type { SimulationSnapshot } from "@/lib/simulation-types";

// 🩺 Hook del Pulso Vital del Crisol
export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot | null>(() => deepCopy(mock_soul));
  const loopRef = useRef<NodeJS.Timeout | null>(null);
  const cycleRef = useRef(0);

  useEffect(() => {
    // 🧬 Inicializa el Núcleo del Crisol con el Alma base
    simulationCore.init(snapshot!);

    // 💓 Pulso Vital — recalcula cada 500 ms
    loopRef.current = setInterval(() => {
      const current = simulationCore.getSnapshot();
      if (!current || !current.running) return;

      // ⚙️ Recalcula estadísticas
      cycleRef.current += 1;
      const updated = recalculateStats(current, cycleRef.current);

      // 🔄 Sincroniza núcleo y HUD
      simulationCore.updateSnapshot(updated);
    }, 500);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []); // Dependencia vacía para que se ejecute solo una vez

  return useSimulation();
}

function useSimulation() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot | null>(() => simulationCore.getSnapshot());

  useEffect(() => {
    const handleSnapshot = (newSnapshot: SimulationSnapshot | null) => {
      setSnapshot(newSnapshot);
    };

    simulationCore.on("snapshotUpdated", handleSnapshot);
    
    handleSnapshot(simulationCore.getSnapshot());

    return () => simulationCore.off("snapshotUpdated", handleSnapshot);
  }, []);

  return snapshot;
}

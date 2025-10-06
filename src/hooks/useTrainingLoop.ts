
"use client";
import { useEffect, useRef, useState } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";
import { simulationCore } from "@/lib/simulation-core";
import { recalculateStats } from "@/lib/training/recalculateStats";
import { SimulationSnapshot } from "@/lib/simulation-types";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot>(() => deepCopy(mock_soul));
  const loopRef = useRef<NodeJS.Timeout | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    // 🧬 Inicializa el Núcleo del Crisol con el Alma base
    simulationCore.init(snapshot);

    // 💓 Activa el Pulso Vital: recalcula cada 500 ms
    loopRef.current = setInterval(() => {
      const current = simulationCore.getSnapshot();
      if (current) {
        // 🔁 Recalcula estadísticas vitales
        const updated = recalculateStats(current, cycle + 1);

        // 🔄 Sincroniza núcleo y HUD
        simulationCore.updateSnapshot(updated);
        setSnapshot(deepCopy(updated));
        setCycle((prev) => prev + 1);
      }
    }, 500);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []); // Se ejecuta solo una vez al montar el componente

  return { snapshot, cycle };
}

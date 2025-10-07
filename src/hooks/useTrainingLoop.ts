
"use client";
import { useState, useEffect } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { simulationCore } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(simulationCore.getSnapshot());
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = deepCopy(snapshot);

      // 🔄 Simulación progresiva de experiencia
      updated.expVida = (updated.expVida ?? 0) + Math.random() * 2.5;
      updated.expAlma = (updated.expAlma ?? 0) + Math.random() * 1.8;

      // Subidas de nivel automáticas
      if (updated.expVida >= 100) {
        updated.levelVida = (updated.levelVida ?? 1) + 1;
        updated.expVida = 0;
      }
      if (updated.expAlma >= 100) {
        updated.levelAlma = (updated.levelAlma ?? 1) + 1;
        updated.expAlma = 0;
      }

      simulationCore.updateSnapshot(updated);
      setSnapshot(updated);
      setCycle((c) => c + 1);
    }, 1800);

    return () => clearInterval(interval);
  }, [snapshot]);

  return { snapshot, cycle };
}

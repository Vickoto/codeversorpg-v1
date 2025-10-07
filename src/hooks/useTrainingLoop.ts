"use client";
import { useState, useEffect } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { simulationCore } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(() => {
    const base = simulationCore.getSnapshot();
    return base ?? {
      levelVida: 1,
      levelAlma: 1,
      expVida: 0,
      expAlma: 0,
      vida: 100,
      energia: 100,
    };
  });
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = deepCopy(snapshot ?? {});

      if (!updated.levelVida) updated.levelVida = 1;
      if (!updated.levelAlma) updated.levelAlma = 1;
      if (updated.expVida == null) updated.expVida = 0;
      if (updated.expAlma == null) updated.expAlma = 0;

      updated.expVida += Math.random() * 2.5;
      updated.expAlma += Math.random() * 1.8;

      if (updated.expVida >= 100) {
        updated.levelVida++;
        updated.expVida = 0;
      }
      if (updated.expAlma >= 100) {
        updated.levelAlma++;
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

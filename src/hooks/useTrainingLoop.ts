"use client";
import { useEffect, useState } from "react";
import { getSnapshot, subscribe, tickSimulation } from "@/lib/simulation/core";
import { useMockSimulation } from "@/lib/simulation/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [cycle, setCycle] = useState(0);

  // 🔹 Si no hay motor real, usar el mock
  useMockSimulation(setSnapshot);

  useEffect(() => {
    try {
      const unsub = subscribe(setSnapshot);
      const interval = setInterval(() => {
        tickSimulation();
        setCycle((c) => c + 1);
      }, 1000);
      return () => {
        clearInterval(interval);
        unsub();
      };
    } catch {
      console.warn("Usando modo de simulación mock");
    }
  }, []);

  return { snapshot, cycle };
}

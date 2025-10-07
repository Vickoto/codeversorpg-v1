"use client";
import { useEffect, useState } from "react";
import { getSnapshot, subscribe, tickSimulation } from "@/lib/simulation/core";
import { useMockSimulation } from "@/lib/simulation/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState(getSnapshot());
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const unsub = subscribe(setSnapshot);
    const interval = setInterval(() => {
      tickSimulation();
      setCycle((c) => c + 1);
    }, 1000);

    return () => {
      unsub();
      clearInterval(interval);
    };
  }, []);

  return { snapshot, cycle };
}

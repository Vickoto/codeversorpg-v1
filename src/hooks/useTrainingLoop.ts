"use client";
import { useEffect, useState } from "react";
import { getSnapshot, subscribe, tickSimulation, type Stats } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<Stats | null>(() => {
    try {
      return getSnapshot();
    } catch {
      return null;
    }
  });
  const [cycle, setCycle] = useState<number>(0);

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

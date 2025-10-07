"use client";
import { useEffect, useState } from "react";
import { getSnapshot, subscribe, updateSimulation, type Stats } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<Stats | null>(() => {
    try {
      return getSnapshot();
    } catch {
      return null;
    }
  });
  const [cycle, setCycle] = useState<number>(snapshot?.cycle ?? 0);

  useEffect(() => {
    const unsub = subscribe((s) => {
      setSnapshot(s);
      setCycle(s.cycle);
    });

    const loop = setInterval(() => {
      updateSimulation();
    }, 1200);

    return () => {
      clearInterval(loop);
      unsub();
    };
  }, []);

  return { snapshot, cycle };
}

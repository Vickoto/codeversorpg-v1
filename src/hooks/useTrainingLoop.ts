"use client";

import { useEffect, useState } from "react";
import { getSnapshot, subscribe, tickSimulation } from "@/lib/simulation-core";
import type { Stats } from "@/lib/simulation-core";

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
    const unsub = subscribe((s) => {
      setSnapshot(s);
      setCycle(c => c + 1);
    });

    const loop = setInterval(() => {
      tickSimulation();
    }, 1200);

    return () => {
      clearInterval(loop);
      unsub();
    };
  }, []);

  return { snapshot, cycle };
}

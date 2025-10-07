
"use client";

import { useEffect, useState } from "react";
import { getSnapshot, subscribe } from "@/lib/simulation-core";
import type { SimulationSnapshot } from "@/lib/simulation-types";


export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(() => getSnapshot());
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const unsub = subscribe((newSnapshot) => {
        setSnapshot(newSnapshot);
        setCycle(c => c + 1);
    });
    return () => unsub();
  }, []);

  return { snapshot, cycle };
}

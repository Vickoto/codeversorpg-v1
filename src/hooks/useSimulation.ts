"use client";
import { useEffect, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";

export function useSimulation() {
  const [snapshot, setSnapshot] = useState<any>(simulationCore.getSnapshot());

  useEffect(() => {
    const handleSnapshot = (newSnapshot: any) => {
      setSnapshot({ ...newSnapshot });
    };

    simulationCore.on("snapshotUpdated", handleSnapshot);
    return () => simulationCore.off("snapshotUpdated", handleSnapshot);
  }, []);

  return snapshot;
}

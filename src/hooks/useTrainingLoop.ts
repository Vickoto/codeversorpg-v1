"use client";
import { useEffect, useRef, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(deepCopy(mock_soul));
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    simulationCore.init(snapshot);

    const handleUpdate = (newSnapshot: any) => {
      setSnapshot(newSnapshot);
      setCycle(newSnapshot.cycle || 0);
    }
    
    simulationCore.on('snapshotUpdated', handleUpdate);

    return () => {
      simulationCore.stop();
      simulationCore.off('snapshotUpdated', handleUpdate);
    };
  }, []);

  return { snapshot, cycle };
}

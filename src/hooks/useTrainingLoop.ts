"use client";
import { useEffect, useRef, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(deepCopy(mock_soul));
  const loopRef = useRef<NodeJS.Timeout | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    simulationCore.init(snapshot);

    loopRef.current = setInterval(() => {
      simulationCore.update();
      setSnapshot(deepCopy(simulationCore.getSnapshot()));
      setCycle((c) => c + 1);
    }, 1000);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []);

  return { snapshot, cycle };
}


"use client";
import { useState, useEffect } from "react";
import { recalculateStats } from "@/lib/stats";
import { mockSoul } from "@/lib/data/test/mock_soul";
import { deepCopy } from "@/lib/utils/deepCopy";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const soul = deepCopy(mockSoul);
    const recalculated = recalculateStats(soul);
    setSnapshot(recalculated);
  }, []);
  
  const handleTick = () => {
      setTick(prev => prev + 1);
  };

  return { snapshot, tick: handleTick };
}

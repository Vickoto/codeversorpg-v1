
"use client";
import { useState, useEffect } from "react";
import { recalculateStats } from "@/lib/stats";
import { mockSoul } from "@/lib/data/test/mock_soul";
import { deepCopy } from "@/lib/utils/deepCopy";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any | null>(null);

  useEffect(() => {
    const soul = deepCopy(mockSoul);
    const recalculated = recalculateStats(soul);
    setSnapshot(recalculated);
  }, []);
  
  const tick = () => {
    setSnapshot((prev: any) => {
        if (!prev) return prev;
        const newSnapshot = recalculateStats(prev);
        newSnapshot.tick = (prev.tick || 0) + 1;
        return newSnapshot;
    });
  };

  return { snapshot, tick };
}


import { useState, useEffect } from "react";
import { recalculateStats } from "@/lib/stats";
import { mockSoul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any | null>(null);

  useEffect(() => {
    const soul = mockSoul();
    const recalculated = recalculateStats(soul);
    setSnapshot(recalculated);
  }, []);

  const tick = () => {
    setSnapshot((prev) =>
      prev ? { ...prev, time: (prev.time ?? 0) + 1 } : prev
    );
  };

  return { snapshot, tick };
}


import { useState, useEffect } from "react";
import { recalculateStats } from "@/lib/stats";
import { mockSoul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const soul = mockSoul();
    const recalculated = recalculateStats(soul);
    setSnapshot(recalculated);
    console.log("🔮 HUD conectado al alma del Maniquí");
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
        setTick(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [])

  return { snapshot, tick };
}

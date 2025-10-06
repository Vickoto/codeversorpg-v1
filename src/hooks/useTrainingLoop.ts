
"use client";
import { useEffect, useState } from "react";
import { mockSoulSnapshot } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(mockSoulSnapshot);

  useEffect(() => {
    const interval = setInterval(() => {
      setSnapshot((prev: any) => {
        // 🧠 Simulación simple: regeneración lenta de HP y MP
        const hp = Math.min(prev.combat.hpActual + 1, prev.combat.hpMax);
        const mp = Math.min(prev.combat.mpActual + 0.5, prev.combat.mpMax);
        const almaExp = (prev.experience.almaExp + 0.3) % prev.experience.almaMax;

        return {
          ...prev,
          timestamp: Date.now(),
          combat: { ...prev.combat, hpActual: hp, mpActual: mp },
          experience: { ...prev.experience, almaExp },
        };
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return { snapshot };
}

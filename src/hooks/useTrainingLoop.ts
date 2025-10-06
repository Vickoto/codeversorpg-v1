"use client";
import { useEffect, useState } from "react";
import { mockSoulSnapshot } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(mockSoulSnapshot);

  useEffect(() => {
    const interval = setInterval(() => {
      setSnapshot((prev: any) => {
        // 🧠 Simulación simple: regeneración lenta de HP, MP y experiencia
        const hp = Math.min(prev.combat.hpActual + 1, prev.combat.hpMax);
        const mp = Math.min(prev.combat.mpActual + 0.5, prev.combat.mpMax);

        // 🧬 Experiencia de Alma (Job)
        let almaExp = prev.experience.almaExp + 0.3;
        let vidaExp = prev.experience.vidaExp + 0.1;

        // Si llegan al máximo, se “resetean” para simular avance por loop
        if (almaExp >= prev.experience.almaMax) almaExp = 0;
        if (vidaExp >= prev.experience.vidaMax) vidaExp = 0;

        return {
          ...prev,
          timestamp: Date.now(),
          combat: { ...prev.combat, hpActual: hp, mpActual: mp },
          experience: { 
            ...prev.experience, 
            almaExp, 
            vidaExp 
          },
        };
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return { snapshot };
}

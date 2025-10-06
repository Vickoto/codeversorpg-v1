"use client";
import { useEffect, useState } from "react";
import { mockSoulSnapshot } from "@/lib/data/test/mock_soul";
import { deepCopy } from "@/lib/utils/deepCopy";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(mockSoulSnapshot);
  const [tick, setTick] = useState(0);

  const reset = () => {
    setSnapshot(deepCopy(mockSoulSnapshot));
    setTick(0);
  };
  
  const step = () => {
      setTick(t => t + 1);
      setSnapshot((prev: any) => {
        const next = deepCopy(prev);
        // ... (lógica de actualización)
        return next;
      });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
      setSnapshot((prev: any) => {
        const next = deepCopy(prev);

        // Regeneración de recursos
        next.combat.hpActual = Math.min(next.combat.hpMax, next.combat.hpActual + 1);
        next.combat.mpActual = Math.min(next.combat.mpMax, next.combat.mpActual + 0.5);

        // Ganancia de experiencia
        next.experience.vidaExp += 0.2;
        next.experience.almaExp += 0.5;

        // Subida de Nivel de Vida
        if (next.experience.vidaExp >= next.experience.vidaMax) {
          next.levels.vida += 1;
          next.experience.vidaExp = 0;
          next.experience.vidaMax = Math.floor(next.experience.vidaMax * 1.2);
        }

        // Subida de Nivel de Alma (Job)
        if (next.experience.almaExp >= next.experience.almaMax) {
          next.levels.alma += 1;
          next.experience.almaExp = 0;
          next.experience.almaMax = Math.floor(next.experience.almaMax * 1.1);
        }
        
        return next;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return { snapshot, tick, step, reset, setRunning: () => {}, running: true };
}

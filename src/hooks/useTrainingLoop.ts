"use client";
import { useState, useEffect } from "react";
import { recalculateStats } from "@/lib/stats";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mockCharacter } from "@/lib/data/test/mock_character";
import { mockSoulSnapshot as mockSoul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [ciclo, setCiclo] = useState(0);

  useEffect(() => {
    // 🧩 Fusionar alma y maniquí (mock)
    const base = deepCopy({
      ...mockCharacter,
      alma: mockSoul,
    });

    setSnapshot(base);

    const interval = setInterval(() => {
      setCiclo((prev) => prev + 1);

      setSnapshot((prev: any) => {
        if (!prev) return base;

        const actualizado = deepClone(prev);

        // 🩸 Simulación de ganancia de exp de vida
        if (actualizado.vida) {
            actualizado.vida.exp += 0.5;
            if (actualizado.vida.exp >= actualizado.vida.expMax) {
            actualizado.vida.exp = 0;
            actualizado.vida.nivel += 1;
            }
        }
        

        // 🔮 Simulación de ganancia de exp de alma
        if(actualizado.alma) {
            actualizado.alma.exp += 0.8;
            if (actualizado.alma.exp >= actualizado.alma.expMax) {
                actualizado.alma.exp = 0;
                actualizado.alma.nivel += 1;
            }
        }


        // 🧠 Recalcular estadísticas derivadas
        const { stats } = recalculateStats(actualizado);
        actualizado.stats = stats;

        return actualizado;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return { snapshot, ciclo };
}

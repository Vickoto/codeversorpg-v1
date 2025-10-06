"use client";
import { useEffect, useState } from "react";
import { baseSnapshot } from "@/lib/data/test/baseSnapshot";
import { deepClone } from "@/lib/utils/deepCopy";

console.log("baseSnapshot =>", baseSnapshot);

// 🎯 Hook principal del ciclo de entrenamiento (Crisol)
export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [ciclo, setCiclo] = useState(0);
  const [diagnostico, setDiagnostico] = useState(false); // 🔍 modo debug on/off

  useEffect(() => {
    if (!snapshot) {
      try {
        const clone = deepClone(baseSnapshot);
        console.log("deepClone OK =>", clone);
        setSnapshot(clone);
      } catch (e) {
        console.error("deepClone ERROR =>", e);
      }
      return;
    }

    const intervalo = setInterval(() => {
      setSnapshot((prev: any) => {
        if (!prev) return baseSnapshot;

        const actualizado = deepClone(prev);

        // 🩸 Simulación de ganancia de exp de vida
        if (actualizado.vida) {
          actualizado.vida.exp += 0.15;

          // 📈 Subida automática de nivel de vida
          if (actualizado.vida.exp >= actualizado.vida.maxExp) {
            actualizado.vida.exp = 0;
            actualizado.vida.nivel += 1;
            actualizado.vida.maxExp = Math.round(actualizado.vida.maxExp * 1.1);
          }
        }

        // 🌌 Simulación de exp del Alma (Job)
        if (actualizado.alma) {
          actualizado.alma.exp += 0.25;

          // 📈 Subida automática del nivel del Alma
          if (actualizado.alma.exp >= actualizado.alma.maxExp) {
            actualizado.alma.exp = 0;
            actualizado.alma.nivel += 1;
            actualizado.alma.maxExp = Math.round(actualizado.alma.maxExp * 1.2);
          }
        }

        // 🩹 Regeneración leve de HP y MP
        if (actualizado.stats.hp < actualizado.stats.maxHp)
          actualizado.stats.hp += 0.5;
        if (actualizado.stats.mp < actualizado.stats.maxMp)
          actualizado.stats.mp += 0.3;

        return actualizado;
      });

      setCiclo((prev) => prev + 1);
    }, 100);

    return () => clearInterval(intervalo);
  }, [snapshot]);

  return { snapshot, ciclo, diagnostico, setDiagnostico };
}

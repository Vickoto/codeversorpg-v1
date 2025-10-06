"use client";
import { useState, useEffect } from "react";
import { deepClone } from "@/lib/utils/deepCopy";

export function useTrainingLoop(baseSnapshot: any) {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!snapshot) {
      setSnapshot(deepClone(baseSnapshot));
      return;
    }

    const loop = setInterval(() => {
      setSnapshot((prev: any) => {
        if (!prev) return baseSnapshot;
        const actualizado = deepClone(prev);

        // 🩸 Simulación de ganancia de exp de vida
        if (actualizado.vida) {
          actualizado.vida.exp += 0.35;
          if (actualizado.vida.exp >= actualizado.vida.maxExp) {
            actualizado.vida.nivel += 1;
            actualizado.vida.exp = 0;
            actualizado.vida.maxExp *= 1.2;
          }
        }

        // 🌙 Simulación de ganancia de exp del alma (Job)
        if (actualizado.alma) {
          actualizado.alma.exp += 0.25;
          if (actualizado.alma.exp >= actualizado.alma.maxExp) {
            actualizado.alma.nivel += 1;
            actualizado.alma.exp = 0;
            actualizado.alma.maxExp *= 1.2;
          }
        }

        // ❤️ HP / 🔵 MP / ⚡ Energía
        if (actualizado.hp < actualizado.maxHp) actualizado.hp += 0.6;
        if (actualizado.mp < actualizado.maxMp) actualizado.mp += 0.3;
        if (actualizado.energia < actualizado.maxEnergia) actualizado.energia += 0.4;

        return actualizado;
      });

      setCycle((c) => c + 1);
    }, 500);

    return () => clearInterval(loop);
  }, [baseSnapshot, snapshot]);

  return { snapshot, cycle };
}

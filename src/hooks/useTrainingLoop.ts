"use client";

import { useEffect, useState } from "react";
import { baseSnapshot } from "@/lib/data/test/baseSnapshot";
import { deepClone } from "@/lib/utils/deepCopy";
import { emitSnapshot, getCurrentSnapshot } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [ciclo, setCiclo] = useState(0);

  useEffect(() => {
    let snapshot = getCurrentSnapshot();
    if (!snapshot) {
      snapshot = deepClone(baseSnapshot);
      emitSnapshot(snapshot);
    }
    
    const intervalo = setInterval(() => {
      setCiclo((prev) => prev + 1);

      const actualizado = deepClone(snapshot);

      if (!actualizado.stats) {
        actualizado.stats = baseSnapshot?.stats
          ? deepClone(baseSnapshot.stats)
          : { hp: 50, maxHp: 100, mp: 30, maxMp: 100 };
      }

      if (typeof actualizado.energia !== "number")
        actualizado.energia = baseSnapshot?.energia ?? 50;
      if (typeof actualizado.maxEnergia !== "number")
        actualizado.maxEnergia = baseSnapshot?.maxEnergia ?? 100;

      if (!actualizado.vida) {
        actualizado.vida = baseSnapshot?.vida
          ? deepClone(baseSnapshot.vida)
          : { nivel: 1, exp: 0, maxExp: 100 };
      }

      if (!actualizado.alma) {
        actualizado.alma = baseSnapshot?.alma
          ? deepClone(baseSnapshot.alma)
          : { nivel: 1, exp: 0, maxExp: 100 };
      }

      if (actualizado.stats.hp < actualizado.stats.maxHp)
        actualizado.stats.hp += 0.5;
      if (actualizado.stats.mp < actualizado.stats.maxMp)
        actualizado.stats.mp += 0.3;

      if (actualizado.energia < actualizado.maxEnergia)
        actualizado.energia += 0.4;

      actualizado.vida.exp += 0.6;
      if (actualizado.vida.exp >= actualizado.vida.maxExp) {
        actualizado.vida.nivel += 1;
        actualizado.vida.exp = 0;
        actualizado.vida.maxExp *= 1.2;
      }

      actualizado.alma.exp += 0.4;
      if (actualizado.alma.exp >= actualizado.alma.maxExp) {
        actualizado.alma.nivel += 1;
        actualizado.alma.exp = 0;
        actualizado.alma.maxExp *= 1.25;
      }

      // 🔄 En lugar de actualizar el estado local, emitimos el latido al Corazón del Crisol.
      emitSnapshot(actualizado);
      snapshot = actualizado; // Actualizamos la referencia local para el siguiente ciclo.
    }, 1000);

    return () => clearInterval(intervalo);
  }, []); // El array de dependencias vacío asegura que el bucle se inicie una sola vez.

  // Este hook ahora solo devuelve el ciclo. El snapshot se obtiene a través de useSimulation.
  return { ciclo };
}

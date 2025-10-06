/**
 * @fileOverview El Corazón del Crisol (Motor de Simulación).
 * Este hook ahora actúa como el motor que impulsa el ciclo de vida de la simulación,
 * emitiendo sus latidos a través del "simulationCore".
 */
"use client";

import { useEffect, useState, useCallback } from "react";
import { baseSnapshot } from "@/lib/data/test/baseSnapshot";
import { deepClone } from "@/lib/utils/deepCopy";
import { emitSnapshot, emitCycleTick, getCurrentSnapshot, resetSimulationCore } from "@/lib/simulation-core";

export function useTrainingLoop() {
  const [ciclo, setCiclo] = useState(0);

  useEffect(() => {
    let snapshot = getCurrentSnapshot();
    if (!snapshot) {
      snapshot = deepClone(baseSnapshot);
      emitSnapshot(snapshot);
    }
    
    const intervalo = setInterval(() => {
      // Usamos una función de callback para asegurar que tenemos el último estado
      // sin depender de él en el array de dependencias.
      setCiclo((prevCiclo) => {
          const nuevoCiclo = prevCiclo + 1;
          
          const ultimoSnapshot = getCurrentSnapshot();
          const actualizado = deepClone(ultimoSnapshot || baseSnapshot);

          // Lógica de actualización del snapshot
          if (!actualizado.stats) actualizado.stats = { hp: 50, maxHp: 100, mp: 30, maxMp: 100 };
          if (typeof actualizado.energia !== "number") actualizado.energia = 50;
          if (typeof actualizado.maxEnergia !== "number") actualizado.maxEnergia = 100;
          if (!actualizado.vida) actualizado.vida = { nivel: 1, exp: 0, maxExp: 100 };
          if (!actualizado.alma) actualizado.alma = { nivel: 1, exp: 0, maxExp: 100 };

          if (actualizado.stats.hp < actualizado.stats.maxHp) actualizado.stats.hp += 0.5;
          if (actualizado.stats.mp < actualizado.stats.maxMp) actualizado.stats.mp += 0.3;
          if (actualizado.energia < actualizado.maxEnergia) actualizado.energia += 0.4;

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
          
          actualizado.cycle = nuevoCiclo;
          
          // 🔱 PULSO DEL CRISOL
          emitSnapshot(actualizado);
          emitCycleTick(nuevoCiclo);

          return nuevoCiclo;
      });
    }, 1000);

    return () => {
        clearInterval(intervalo);
        resetSimulationCore();
    };
  }, []);

  return { ciclo };
}

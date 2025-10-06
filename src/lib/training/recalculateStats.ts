
// src/lib/training/recalculateStats.ts
import { deepCopy } from "../utils/deepCopy";
import type { SimulationSnapshot } from "../simulation-types";

export function recalculateStats(
  soul: SimulationSnapshot,
  cycle: number
): SimulationSnapshot {
  const actualizado = deepCopy(soul);
  actualizado.cycle = cycle;

  // Simulación de regeneración y consumo
  if (actualizado.vida) {
    actualizado.vida.hp = Math.min(
      actualizado.vida.maxHP,
      actualizado.vida.hp + 0.5
    );
    actualizado.vida.exp = (actualizado.vida.exp + 0.5) % actualizado.vida.expMax;
  }
  
  if(actualizado.alma) {
    actualizado.alma.mp = Math.max(
      0,
      actualizado.alma.mp - 0.1
    );
    actualizado.alma.exp = (actualizado.alma.exp + 0.3) % actualizado.alma.expMax;
  }

  if (actualizado.energia) {
    actualizado.energia.valor = Math.min(
      actualizado.energia.maxValor,
      actualizado.energia.valor + 0.4
    );
  }

  return actualizado;
}

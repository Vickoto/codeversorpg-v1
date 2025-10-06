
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
  actualizado.vida.hp = Math.min(
    actualizado.vida.maxHP,
    actualizado.vida.hp + 0.2
  );
  actualizado.alma.mp = Math.max(
    0,
    actualizado.alma.mp - 0.1
  );

  if (!actualizado.vida.exp) actualizado.vida.exp = 0;
  if (!actualizado.vida.expMax) actualizado.vida.expMax = 100;
  actualizado.vida.exp = (actualizado.vida.exp + 0.5) % actualizado.vida.expMax;


  return actualizado;
}


// src/lib/training/recalculateStats.ts
import { deepClone } from "../utils/deepCopy";
import type { SimulationSnapshot } from "../simulation-types";

export function recalculateStats(
  soul: SimulationSnapshot,
  cycle: number
): SimulationSnapshot {
  const actualizado = deepClone(soul);
  actualizado.cycle = cycle;

  // Asegurarse de que las propiedades existen antes de actualizarlas
  if (!actualizado.vida) actualizado.vida = { hp: 0, maxHP: 100, exp: 0, nivel: 1 };
  if (!actualizado.alma) actualizado.alma = { mp: 0, maxMP: 100, exp: 0, nivel: 1 };

  actualizado.vida.hp = Math.min(
    actualizado.vida.maxHP,
    actualizado.vida.hp + 0.5
  );

  actualizado.alma.mp = Math.min(
    actualizado.alma.maxMP,
    actualizado.alma.mp + 0.3
  );

  if (actualizado.energia) {
    actualizado.energia.valor = Math.min(
      actualizado.energia.maxValor,
      actualizado.energia.valor + 0.4
    );
  }

  return actualizado;
}

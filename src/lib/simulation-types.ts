
/**
 * @fileoverview Papiro de Tipos del Crisol.
 * Unifica las definiciones de tipos para el universo de simulación.
 */

export interface SimulationSnapshot {
  cycle: number;
  vida: {
    hp: number;
    maxHP: number;
    exp: number;
    nivel: number;
  };
  alma: {
    mp: number;
    maxMP: number;
    exp: number;
    nivel: number;
  };
  energia?: {
    valor: number;
    maxValor: number;
  };
  running?: boolean;
}

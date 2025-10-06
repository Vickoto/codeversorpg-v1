
// 🧬 Alma Base del Crisol
// Este archivo define la entidad inicial para todas las simulaciones.
import type { SimulationSnapshot } from '@/lib/simulation-types';

export const mock_soul: SimulationSnapshot = {
  cycle: 0,
  vida: {
    hp: 80,
    maxHP: 100,
    exp: 0,
    nivel: 1,
  },
  alma: {
    mp: 40,
    maxMP: 50,
    exp: 0,
    nivel: 1,
  },
  energia: {
    valor: 70,
    maxValor: 100,
  },
  running: false,
};

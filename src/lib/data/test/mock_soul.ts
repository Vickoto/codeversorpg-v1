
// src/lib/data/test/mock_soul.ts
import type { SimulationSnapshot } from '@/lib/simulation-types';

export const mock_soul: SimulationSnapshot = {
  cycle: 0,
  vida: {
    hp: 60.5,
    maxHP: 100,
    exp: 12.6,
    expMax: 100,
    nivel: 1,
  },
  alma: {
    mp: 36.3,
    maxMP: 100,
    exp: 0,
    expMax: 100,
    nivel: 1,
  },
  energia: {
    valor: 45,
    maxValor: 100,
  },
  running: false,
};

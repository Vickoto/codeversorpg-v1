/**
 * @fileoverview Alma de Pruebas del Crisol (v15.6)
 * Fuente base para simulación y diagnóstico visual.
 * Cada campo refleja el estado inicial del Maniquí de Pruebas.
 */

import type { SimulationSnapshot } from '@/lib/simulation-types';

export const mock_soul: SimulationSnapshot = {
  cycle: 0,
  vida: {
    hp: 100,
    maxHP: 100,
    exp: 12.6,
    nivel: 1,
  },
  alma: {
    mp: 100,
    maxMP: 100,
    exp: 8.4,
    nivel: 1,
  },
  energia: {
    valor: 100,
    maxValor: 100,
  },
  running: false,
};

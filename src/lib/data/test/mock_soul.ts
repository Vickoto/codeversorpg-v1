// 🧬 Alma Base del Crisol
// Este archivo define la entidad inicial para todas las simulaciones.
import type { SimulationSnapshot } from '@/lib/simulation-core';

export const mock_soul: SimulationSnapshot = {
  cycle: 0,
  vida: {
    level: 1,
    exp: 0,
    maxExp: 100,
    hp: 80,
    maxHp: 100,
  },
  alma: {
    level: 1,
    exp: 0,
    maxExp: 120,
    mp: 50,
    maxMp: 50,
  },
  energia: {
    value: 70,
    max: 100,
  },
  character: {
    id: 'mock_001',
    name: 'Maniquí de Pruebas',
    attributes: {
      strength: 10,
      agility: 8,
      intelligence: 6,
    },
    equipment: [],
    combatStats: {
      attack: 15,
      defense: 12,
      speed: 8,
    },
    metadata: {
      version: '1.0.0-crisol',
      origin: 'Forja',
    },
  },
};

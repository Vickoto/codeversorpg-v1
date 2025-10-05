// src/lib/simulation/recalculateStats.ts
// Motor unificado de simulación - "Crisol de Cálculo"

import { mock_soul } from "@/lib/data/test/mock_soul";

export function recalculateStats(personaje = mock_soul) {
  const base = personaje.atributos;
  const equipo = personaje.equipo;
  const flats = {
    ataque: equipo.arma?.poder || 0,
    defensa: equipo.armadura?.defensa || 0,
    critico: equipo.accesorio?.bonus || 0,
  };
  const percents = {
    ataque: 0.05 * base.fuerza,
    defensa: 0.03 * base.vitalidad,
    velocidad: 0.02 * base.agilidad,
  };

  const total = {
    ataque: Math.round(base.fuerza + flats.ataque + percents.ataque),
    defensa: Math.round(base.vitalidad + flats.defensa + percents.defensa),
    velocidad: Math.round(base.agilidad + percents.velocidad),
    critico: Math.round(base.suerte / 2 + flats.critico),
    hp: Math.round(base.vitalidad * 10),
    mp: Math.round(base.intelecto * 8),
  };

  const breakdown = { base, equipo, flats, percents, total };
  return breakdown;
}

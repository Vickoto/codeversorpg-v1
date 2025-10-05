// src/lib/simulation/recalculateStats.ts
// Motor unificado de simulación - "Crisol de Cálculo"

import { mock_soul } from "@/lib/data/test/mock_soul";

export function recalculateStats(personaje = mock_soul) {
  const base = personaje.atributos;
  const equipo = personaje.equipo;
  
  // Adaptación para que coincida con la estructura de mock_soul
  const flats = {
    ataque: equipo?.arma?.poder || 0,
    defensa: equipo?.armadura?.defensa || 0,
    critico: equipo?.accesorio?.bonus || 0,
  };

  // Simulación de bonos porcentuales, ya que no existen en el mock
  const percents = {
    ataque: (base.fuerza || 0) * 5, // 5% de la fuerza como bono
    defensa: (base.vitalidad || 0) * 3, // 3% de la vitalidad como bono
    velocidad: (base.agilidad || 0) * 2, // 2% de la agilidad como bono
  };

  const total = {
    ataque: Math.round((base.fuerza || 0) + flats.ataque + (percents.ataque / 100)),
    defensa: Math.round((base.vitalidad || 0) + flats.defensa + (percents.defensa / 100)),
    velocidad: Math.round((base.agilidad || 0) + (percents.velocidad / 100)),
    critico: Math.round((base.suerte || 0) / 2 + flats.critico),
    hp: Math.round((base.vitalidad || 0) * 10),
    mp: Math.round((base.intelecto || 0) * 8),
  };

  const breakdown = { base, equipo, flats, percents, total };
  return breakdown;
}

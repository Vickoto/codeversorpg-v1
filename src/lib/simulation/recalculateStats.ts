// src/lib/simulation/recalculateStats.ts
// Motor unificado de simulación - "Crisol de Cálculo"

import { mock_soul } from "@/lib/data/test/mock_soul";

export function recalculateStats(personaje = mock_soul) {
  // Seguridad: si base no existe, crear un objeto por defecto
  const base = personaje?.atributos || {
    fuerza: 0,
    vitalidad: 0,
    agilidad: 0,
    inteligencia: 0,
    destreza: 0,
    suerte: 0,
    constitucion: 0,
  };

  const equipo = personaje.equipo || {};
  
  const flats = {
    ataque: equipo.arma?.poder || 0,
    defensa: equipo.armadura?.defensa || 0,
    critico: equipo.accesorio?.bonus || 0,
  };
  
  // Simulación de bonos porcentuales
  const percents = {
    ataque: (base.fuerza || 0) * 0.05, // 5% de la fuerza como bono
    defensa: (base.vitalidad || 0) * 0.03, // 3% de la vitalidad como bono
    velocidad: (base.agilidad || 0) * 0.02, // 2% de la agilidad como bono
  };

  const total = {
    ataque: Math.round((base.fuerza || 0) + (flats.ataque || 0) + (percents.ataque || 0)),
    defensa: Math.round((base.vitalidad || 0) + (flats.defensa || 0) + (percents.defensa || 0)),
    velocidad: Math.round((base.agilidad || 0) + (percents.velocidad || 0)),
    critico: Math.round((base.suerte || 0) / 2 + (flats.critico || 0)),
    hp: Math.round((base.vitalidad || 0) * 10),
    mp: Math.round((base.inteligencia || 0) * 8),
  };

  const breakdown = { base, equipo, flats, percents, total };
  return breakdown;
}

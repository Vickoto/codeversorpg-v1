// src/lib/training/recalculateStats.ts
import { testCharacter } from "@/lib/data/test/testCharacter";

export function recalculateStats(char = testCharacter) {
  const base = structuredClone(char.atributos || {});

  // Bonos planos de equipo (ninguno activo aún)
  const equipment = { fuerza: 0, agilidad: 0, vitalidad: 0, inteligencia: 0, suerte: 0 };

  // Bonos fijos y porcentuales
  const flats = { fuerza: 2, agilidad: 1, vitalidad: 3, inteligencia: 0, suerte: 0 };
  const percents = {
    fuerza: 0.05,
    agilidad: 0.03,
    vitalidad: 0.04,
    inteligencia: 0.02,
    suerte: 0.01,
  };

  // Cálculo total de atributos
  const total = Object.keys(base).reduce((acc: any, key) => {
    const baseVal = base[key] || 0;
    const eqVal = equipment[key] || 0;
    const flatVal = flats[key] || 0;
    const percentVal = percents[key] || 0;
    acc[key] = Math.floor((baseVal + eqVal + flatVal) * (1 + percentVal));
    return acc;
  }, {});

  // Derivar estadísticas de combate
  const derived = {
    vidaMax: total.vitalidad * 10,
    manaMax: total.inteligencia * 8,
    ataque: total.fuerza * 2,
    defensa: total.vitalidad * 1.5,
    velocidad: total.agilidad * 1.2,
  };

  return { base, equipment, flats, percents, total, derived };
}

// 🧱 Motor Unificado de Estadísticas — v4.0.0
// Reforjado bajo la Ley Sagrada: "Nada entra, nada sale".
// El motor opera en aislamiento total, procesando copias profundas de las entidades.

import { deepCopy } from "@/lib/utils/deepCopy";

// 🧠 Función principal: recalcula atributos y estadísticas derivadas del personaje
export function recalculateStats(entity: any) {
  // 🛡️ Escudo de Entidad Nula
  if (!entity) {
    console.warn("⚠️ recalculateStats recibió entidad nula. Devolviendo estructura base vacía.");
    return {
      attributes: { strength: 0, agility: 0, intelligence: 0 },
      combatStats: {
        total: {
          hpActual: 0,
          hpMax: 0,
          attack: 0,
          defense: 0,
          speed: 0,
        }
      },
    };
  }

  // 🔧 Normalizar estructura mínima
  const e = deepCopy(entity);
  e.attributes = e.attributes ?? { strength: 0, agility: 0, intelligence: 0 };
  e.equipment = Array.isArray(e.equipment) ? e.equipment : [];

  const base = e.attributes;
  const equipment = e.equipment;

  const flats: Record<string, number> = {};
  const percents: Record<string, number> = {};

  // Accumular modificadores de equipamiento
  for (const item of equipment) {
    if (!item) continue;
    if (item.flat && typeof item.flat === "object") {
      for (const [k, v] of Object.entries<number>(item.flat)) {
        flats[k] = (flats[k] ?? 0) + (Number(v) || 0);
      }
    }
    if (item.percent && typeof item.percent === "object") {
      for (const [k, v] of Object.entries<number>(item.percent)) {
        percents[k] = (percents[k] ?? 0) + (Number(v) || 0);
      }
    }
  }

  // Fórmulas base (ajustables según reglas de diseño)
  const calcAttack = (attrs: any) => (attrs.strength * 1.5 + (flats.attack ?? 0)) * (1 + ((percents.attack ?? 0) / 100));
  const calcDefense = (attrs: any) => (attrs.agility * 1.2 + (flats.defense ?? 0)) * (1 + ((percents.defense ?? 0) / 100));
  const calcSpeed = (attrs: any) => (attrs.agility * 1.1 + (flats.speed ?? 0)) * (1 + ((percents.speed ?? 0) / 100));

  const total = {
    attack: Number(calcAttack(base).toFixed(1)),
    defense: Number(calcDefense(base).toFixed(1)),
    speed: Number(calcSpeed(base).toFixed(1)),
  };

  e.combatStats = {
    base,
    equipment,
    flats,
    percents,
    total,
    calculatedAt: Date.now(),
  };

  return e;
}

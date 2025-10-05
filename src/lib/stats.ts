// 🧱 Motor Unificado de Estadísticas — v3.5.5
// Reforjado bajo la Ley Sagrada: "Nada entra, nada sale".
// El motor opera en aislamiento total, procesando copias profundas de las entidades.

import { deepCopy } from "@/lib/utils/deepCopy";

// 🧠 Función principal: recalcula atributos y estadísticas derivadas del personaje
export function recalculateStats(e: any) {
  // 🛡️ Escudo de Entidad Nula
  if (!e) {
    console.warn("⚠️ recalculateStats recibió entidad nula. Devolviendo estructura base vacía.");
    return {
      attributes: { strength: 0, agility: 0, intelligence: 0 },
      derived: { hpActual: 0, hpMax: 0, attack: 0, defense: 0, speed: 0 },
    };
  }

  // 🔧 Normalizar estructura mínima
  e.attributes = e.attributes ?? { strength: 0, agility: 0, intelligence: 0 };
  e.equipment = Array.isArray(e.equipment) ? e.equipment : [];

  // 🧩 Clon de seguridad (ninguna mutación externa)
  const base = deepCopy(e.attributes);

  // ⚔️ Aplicar modificadores de equipo (si existen)
  const flatBonus: Record<string, number> = { strength: 0, agility: 0, intelligence: 0 };
  const percentBonus: Record<string, number> = { strength: 0, agility: 0, intelligence: 0 };

  for (const item of e.equipment) {
    if (!item || !item.modifiers) continue;
    for (const [key, mod] of Object.entries(item.modifiers as Record<string, { type: string, value: number }>)) {
      if (mod.type === "flat") flatBonus[key] = (flatBonus[key] || 0) + mod.value;
      if (mod.type === "percent") percentBonus[key] = (percentBonus[key] || 0) + mod.value;
    }
  }

  // 🧮 Calcular atributos finales
  const finalAttributes: Record<string, number> = {};
  for (const key of Object.keys(base)) {
    const baseVal = base[key] ?? 0;
    const flatVal = flatBonus[key] ?? 0;
    const percVal = percentBonus[key] ?? 0;
    finalAttributes[key] = Math.round((baseVal + flatVal) * (1 + percVal / 100));
  }

  // 💥 Calcular estadísticas derivadas
  const hpMax = 100 + (finalAttributes.strength || 0) * 10;
  const attack = (finalAttributes.strength || 0) * 2 + (finalAttributes.agility || 0);
  const defense = (finalAttributes.strength || 0) + (finalAttributes.intelligence || 0) * 0.5;
  const speed = 10 + (finalAttributes.agility || 0) * 1.5;
  const manaMax = 50 + (finalAttributes.intelligence || 0) * 8;

  // 🔄 Asegurar consistencia del estado interno
  const hpActual = Math.min(e.statsDerivadas?.hpActual ?? hpMax, hpMax);

  // 🧾 Resultado final
  return {
    attributes: finalAttributes,
    derived: {
      hpActual,
      hpMax,
      manaMax,
      attack,
      defense,
      speed,
    },
  };
}

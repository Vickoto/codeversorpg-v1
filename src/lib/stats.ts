
// src/lib/stats.ts
import { deepCopy } from "@/lib/utils/deepCopy";

/**
 * recalculateStats
 * - Recibe una entidad (clonada por el caller idealmente).
 * - Devuelve una nueva entidad con campo .combatStats
 * - Breakdown: base, equipment, flats, percents, total
 *
 * Regla sagrada: no mutar la entidad original (este archivo trabaja sobre copia propia).
 */
export function recalculateStats(entity: any) {
  const e = deepCopy(entity);

  // Normalizar estructura mínima
  e.attributes = e.attributes ?? { strength: 0, agility: 0, intelligence: 0 };
  e.equipment = Array.isArray(e.equipment) ? e.equipment : [];

  const base = deepCopy(e.attributes);
  const equipment = deepCopy(e.equipment);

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
  // Estas funciones son intencionalmente simples y documentadas para auditar.
  const calcAttack = (attrs: any) => (attrs.strength * 1.5 + (flats.attack ?? 0)) * (1 + ((percents.attack ?? 0) / 100));
  const calcDefense = (attrs: any) => (attrs.agility * 1.2 + (flats.defense ?? 0)) * (1 + ((percents.defense ?? 0) / 100));
  const calcSpeed = (attrs: any) => (attrs.agility * 1.1 + (flats.speed ?? 0)) * (1 + ((percents.speed ?? 0) / 100));

  const total = {
    attack: Number(calcAttack(base).toFixed(2)),
    defense: Number(calcDefense(base).toFixed(2)),
    speed: Number(calcSpeed(base).toFixed(2)),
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

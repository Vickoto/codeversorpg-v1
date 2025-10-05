// src/lib/training/recalculateStats.ts
// Módulo temporal hasta integrar el motor definitivo.

export function recalculateStats(baseAttrs: any) {
  if (!baseAttrs) return { total: {}, breakdown: {} };

  const breakdown = {
    fuerza: { base: baseAttrs.fuerza || 0, bonus: 0, total: baseAttrs.fuerza || 0 },
    agilidad: { base: baseAttrs.agilidad || 0, bonus: 0, total: baseAttrs.agilidad || 0 },
    vitalidad: { base: baseAttrs.vitalidad || 0, bonus: 0, total: baseAttrs.vitalidad || 0 },
    sabiduria: { base: baseAttrs.sabiduria || 0, bonus: 0, total: baseAttrs.sabiduria || 0 },
  };

  // Derivadas simples
  const total = {
    vida: 100 + breakdown.vitalidad.total * 10,
    mana: 50 + breakdown.sabiduria.total * 8,
    daño: breakdown.fuerza.total * 2 + breakdown.agilidad.total,
    defensa: breakdown.vitalidad.total * 1.5,
  };

  return { total, breakdown };
}

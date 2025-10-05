
// src/lib/training/recalculateStats.ts
import { testCharacter } from "@/lib/data/test/testCharacter";
import type { Personaje } from "@/lib/types";

/**
 * Estructura de salida
 */
export type RecalculatedStats = {
  stats: {
    ataqueFisicoMin: number;
    ataqueFisicoMax: number;
    ataqueMagicoMin: number;
    ataqueMagicoMax: number;
    defensaFisica: number;
    defensaMagica: number;
    precision: number;
    evasion: number;
    probCritico: number;
    dañoCritico: number;
    hpMax: number;
    hpActual?: number;
    mpMax: number;
    mpActual?: number;
    velocidadAtaque: number;
    [k: string]: any;
  };
  bonuses: Record<string, number>;
  totalAttributes: Record<string, number>;
  breakdown: {
    base: Record<string, number>;
    equipo: Record<string, any>;
    flats: Record<string, number>;
    percents: Record<string, number>;
    total: Record<string, number>;
  };
};

/** helpers */
const safeNum = (v: any) => (typeof v === "number" && !isNaN(v) ? v : 0);

export function recalculateStats(personaje: Partial<Personaje> = {}): RecalculatedStats {
  // base attributes (asegurar todas las claves)
  const baseAttrs = personaje.atributos || ({} as Record<string, number>);
  const base = {
    fuerza: safeNum(baseAttrs.fuerza),
    agilidad: safeNum(baseAttrs.agilidad),
    destreza: safeNum(baseAttrs.destreza),
    inteligencia: safeNum(baseAttrs.inteligencia),
    vitalidad: safeNum(baseAttrs.vitalidad),
    constitucion: safeNum(baseAttrs.constitucion),
    suerte: safeNum(baseAttrs.suerte),
  };

  // equipo (normalizar)
  const equipo = personaje.equipo || {};
  // Nota: los nombres de slot pueden variar en tu proyecto; adaptarlo si es necesario
  const equipStatsAggregate = {
    ataqueFlat: 0,
    defensaFlat: 0,
    critFlat: 0,
    hpFlat: 0,
    mpFlat: 0,
    velocidadFlat: 0,
  };

  // Recolectar flats desde objetos de equipo (soporta distintos shapes)
  try {
    const equipArray = Object.values(equipo).filter(Boolean);
    equipArray.forEach((item: any) => {
      if (!item) return;
      const stats = item.stats || item.bonus || {};
      equipStatsAggregate.ataqueFlat += safeNum(stats.ataque || stats.poder || 0);
      equipStatsAggregate.defensaFlat += safeNum(stats.defensa || 0);
      equipStatsAggregate.critFlat += safeNum(stats.critico || stats.bonus || 0);
      equipStatsAggregate.hpFlat += safeNum(stats.hp || 0);
      equipStatsAggregate.mpFlat += safeNum(stats.mp || 0);
      equipStatsAggregate.velocidadFlat += safeNum(stats.velocidad || 0);
    });
  } catch (e) {
    // no bloquear en caso de forma inesperada
    console.error("recalculateStats: error iterando equipo", e);
  }

  // flats
  const flats = {
    ataque: equipStatsAggregate.ataqueFlat,
    defensa: equipStatsAggregate.defensaFlat,
    critico: equipStatsAggregate.critFlat,
    hp: equipStatsAggregate.hpFlat,
    mp: equipStatsAggregate.mpFlat,
    velocidad: equipStatsAggregate.velocidadFlat,
  };

  // porcentuales basados en atributos base
  const percents = {
    ataque: Math.round(base.fuerza * 0.05 * 100) / 100, // 5% * fuerza
    defensa: Math.round(base.vitalidad * 0.03 * 100) / 100,
    velocidad: Math.round(base.agilidad * 0.02 * 100) / 100,
  };

  // totals de atributos (atributo base + bonus de equipo si se requiere)
  const totalAttributes: Record<string, number> = {
    fuerza: base.fuerza,
    agilidad: base.agilidad,
    destreza: base.destreza,
    inteligencia: base.inteligencia,
    vitalidad: base.vitalidad,
    constitucion: base.constitucion,
    suerte: base.suerte,
  };

  // stats derivados sencillos
  const ataqueBase = base.fuerza;
  const defensaBase = base.vitalidad;
  const velocidadBase = base.agilidad;
  const destrezaBase = base.destreza;
  const inteligenciaBase = base.inteligencia;
  const suerteBase = base.suerte;

  const stats = {
    ataqueFisicoMin: Math.max(0, Math.round(ataqueBase * 1 + flats.ataque * 0.6)),
    ataqueFisicoMax: Math.max(0, Math.round(ataqueBase * 1.5 + flats.ataque)),
    ataqueMagicoMin: Math.max(0, Math.round(inteligenciaBase * 1 + flats.ataque * 0.3)),
    ataqueMagicoMax: Math.max(0, Math.round(inteligenciaBase * 1.6 + flats.ataque * 0.5)),
    defensaFisica: Math.max(0, Math.round(defensaBase * 1 + flats.defensa + percents.defensa)),
    defensaMagica: Math.max(0, Math.round(inteligenciaBase * 0.5 + flats.defensa * 0.5)),
    precision: Math.round((destrezaBase * 1) + (suerteBase * 0.2)),
    evasion: Math.round(velocidadBase * 1 + destrezaBase * 0.3),
    probCritico: Math.round(suerteBase * 0.5 + destrezaBase * 0.2 + flats.critico),
    dañoCritico: Math.round(150 + destrezaBase * 1),
    hpMax: Math.max(1, Math.round(base.vitalidad * 10 + flats.hp)),
    hpActual: undefined,
    mpMax: Math.max(0, Math.round(base.inteligencia * 8 + flats.mp)),
    mpActual: undefined,
    velocidadAtaque: Math.max(1, Math.round(1 + velocidadBase * 0.1 + flats.velocidad)),
  };

  // Si el personaje tenía stats actuales, conservarlos dentro de límites
  if (personaje.statsDerivadas) {
    stats.hpActual = Math.min(personaje.statsDerivadas.hpActual ?? stats.hpMax, stats.hpMax);
    stats.mpActual = Math.min(personaje.statsDerivadas.mpActual ?? stats.mpMax, stats.mpMax);
  } else {
    stats.hpActual = stats.hpMax;
    stats.mpActual = stats.mpMax;
  }

  // bonuses: en el futuro puede contener bonus por items, pasivas, etc.
  const bonuses: Record<string, number> = {
    fuerza: 0,
    agilidad: 0,
    destreza: 0,
    inteligencia: 0,
    vitalidad: 0,
    constitucion: 0,
    suerte: 0,
  };

  const total = {
    ataque: Math.round((ataqueBase || 0) + (flats.ataque || 0) + (percents.ataque || 0)),
    defensa: Math.round((defensaBase || 0) + (flats.defensa || 0) + (percents.defensa || 0)),
    velocidad: Math.round((velocidadBase || 0) + (flats.velocidad || 0) + (percents.velocidad || 0)),
    critico: Math.round((suerteBase || 0) / 2 + (flats.critico || 0)),
    hp: stats.hpMax,
    mp: stats.mpMax,
  };

  const breakdown = { base, equipo, flats, percents, total };

  return {
    stats,
    bonuses,
    totalAttributes,
    breakdown,
  };
}

export default recalculateStats;

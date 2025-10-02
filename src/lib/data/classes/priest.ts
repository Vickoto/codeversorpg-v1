/**
 * @fileOverview Grimorio de Relevancia del Sacerdote.
 * Define qué estadísticas son pertinentes para la clase Sacerdote.
 * Ahora incluye la regeneración de maná.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoMaldicionNecroticaPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionVitalPorTurno',
    'restauracionManaPorTurno',
    'escudoDeLuzPorTurno',
];

const relevantBuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantDebuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaMaldicion',
    'resistenciaSilencio',
    'resistenciaSueño',
];

export const PRIEST_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    buffs: relevantBuffs,
    debuffs: relevantDebuffs,
    resistances: relevantResistances,
};

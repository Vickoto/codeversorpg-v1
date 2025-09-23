/**
 * @fileOverview Grimorio de Relevancia del Sacerdote.
 * Define qué estadísticas son pertinentes para la clase Sacerdote.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoMaldicionNecroticaPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionPorTurno',
    'restauracionManaPorTurno',
    'escudoDeLuzPorTurno',
];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaMaldicion',
    'resistenciaSilencio',
    'resistenciaSueño',
];

export const PRIEST_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    resistances: relevantResistances,
};

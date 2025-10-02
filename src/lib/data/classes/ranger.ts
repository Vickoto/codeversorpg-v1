/**
 * @fileOverview Grimorio de Relevancia del Guardabosques.
 * Define qué estadísticas son pertinentes para la clase Guardabosques.
 * Ahora incluye la regeneración de energía.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoSangradoPorTurno',
    'dañoVenenoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'restauracionEnergiaPorTurno',
];

const relevantBuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantDebuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaSangrado',
    'resistenciaCeguera',
    'resistenciaParalisis',
];

export const RANGER_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    buffs: relevantBuffs,
    debuffs: relevantDebuffs,
    resistances: relevantResistances,
};

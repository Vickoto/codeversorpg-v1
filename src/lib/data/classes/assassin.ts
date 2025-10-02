/**
 * @fileOverview Grimorio de Relevancia del Asesino.
 * Define qué estadísticas son pertinentes para la clase Asesino.
 * Ahora incluye la regeneración de energía.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoVenenoPorTurno',
    'dañoSangradoPorTurno',
    'drenadoTormentoPsiquicoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'restauracionEnergiaPorTurno',
];

const relevantBuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantDebuffs: (keyof Personaje['statsDerivadas'])[] = [];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaVeneno',
    'resistenciaSangrado',
    'resistenciaCeguera',
    'resistenciaParalisis',
];

export const ASSASSIN_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    buffs: relevantBuffs,
    debuffs: relevantDebuffs,
    resistances: relevantResistances,
};

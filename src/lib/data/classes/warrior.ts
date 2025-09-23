/**
 * @fileOverview Grimorio de Relevancia del Guerrero.
 * Define qué estadísticas son pertinentes para la clase Guerrero.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoSangradoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'restauracionEnergiaPorTurno',
];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaSangrado',
    'resistenciaParalisis',
    'resistenciaPetrificacion',
];

export const WARRIOR_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    resistances: relevantResistances,
};

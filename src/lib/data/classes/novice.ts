/**
 * @fileOverview Grimorio de Relevancia del Novato.
 * Define qué estadísticas son pertinentes para la clase Novato.
 * AHORA INCLUYE LA CURACIÓN POR TIEMPO.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoQuemaduraPorTurno',
    'dañoVenenoPorTurno',
    'dañoSangradoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionPorTurno',
];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaVeneno',
    'resistenciaSangrado',
    'resistenciaQuemadura',
];

export const NOVICE_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    resistances: relevantResistances,
};

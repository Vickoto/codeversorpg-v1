/**
 * @fileOverview Grimorio de Relevancia del Novato.
 * Define qué estadísticas son pertinentes para la clase Novato.
 * AHORA INCLUYE la nueva Regeneración del Novato.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoQuemaduraPorTurno',
    'dañoVenenoPorTurno',
    'dañoSangradoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionNovatoPorTurno',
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

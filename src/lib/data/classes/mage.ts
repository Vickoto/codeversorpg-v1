/**
 * @fileOverview Grimorio de Relevancia del Mago.
 * Define qué estadísticas son pertinentes para la clase Mago.
 * AHORA INCLUYE el nuevo DoT 'dañoCongelacionProfundaPorTurno'.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoQuemaduraPorTurno',
    'dañoCongelacionProfundaPorTurno',
    'dañoElectrocuciónPorTurno',
    'dañoCorrupcionArcanaPorTurno',
    'dañoFamiliarArcanoPorTurno',
    'dañoCuchillaVientoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'restauracionManaPorTurno',
    'escudoDeLuzPorTurno',
];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaQuemadura',
    'resistenciaSilencio',
    'resistenciaConfusion',
    'resistenciaAturdimiento',
];

export const MAGE_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    resistances: relevantResistances,
};

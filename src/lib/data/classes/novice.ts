/**
 * @fileOverview Grimorio de Relevancia del Novato.
 * Define qué estadísticas son pertinentes para la clase Novato.
 * Ahora incluye la regeneración vital.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoQuemaduraPorTurno',
    'dañoVenenoPorTurno',
    'dañoCongelacionProfundaPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionVitalPorTurno',
];

const relevantBuffs: (keyof Personaje['statsDerivadas'])[] = [
    'bonoFuerzaBuff',
];

const relevantDebuffs: (keyof Personaje['statsDerivadas'])[] = [
    'reduccionDefensaDebuff',
    'reduccionVelocidadAtaqueDebuff',
];

const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaVeneno',
    'resistenciaSangrado',
    'resistenciaQuemadura',
];

export const NOVICE_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    buffs: relevantBuffs,
    debuffs: relevantDebuffs,
    resistances: relevantResistances,
};

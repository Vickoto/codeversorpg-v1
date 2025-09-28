/**
 * @fileOverview Grimorio de Relevancia del Novato.
 * Define qué estadísticas son pertinentes para la clase Novato.
 * AHORA INCLUYE la nueva estadística de Debuff para la ralentización.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoQuemaduraPorTurno',
    'dañoVenenoPorTurno',
    'dañoCongelacionProfundaPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'curacionRegeneracionNovatoPorTurno',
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

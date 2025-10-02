/**
 * @fileOverview Grimorio de Relevancia del Guerrero.
 * Define qué estadísticas son pertinentes para la clase Guerrero.
 * v2.0: Se añade `curacionRegeneracionVitalPorTurno` a la nueva categoría de `buffs`.
 */

import type { Personaje } from '@/lib/types';

const relevantDots: (keyof Personaje['statsDerivadas'])[] = [
    'dañoSangradoPorTurno',
];

const relevantHots: (keyof Personaje['statsDerivadas'])[] = [
    'restauracionEnergiaPorTurno',
];

const relevantBuffs: (keyof Personaje['statsDerivadas'])[] = [
    'bonoFuerzaBuff',
    'curacionRegeneracionVitalPorTurno', // Movido a buffs como "Pasiva Activa"
];

const relevantDebuffs: (keyof Personaje['statsDerivadas'])[] = [
    'probTotalAturdimientoGolpeEscudo'
];


const relevantResistances: (keyof Personaje['statsDerivadas'])[] = [
    'resistenciaSangrado',
    'resistenciaParalisis',
    'resistenciaPetrificacion',
];

export const WARRIOR_RELEVANT_STATS = {
    dots: relevantDots,
    hots: relevantHots,
    buffs: relevantBuffs,
    debuffs: relevantDebuffs,
    resistances: relevantResistances,
};

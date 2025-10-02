/**
 * @fileOverview Grimorio de Relevancia del Guerrero.
 * Define qué estadísticas son pertinentes para la clase Guerrero.
 * v5.0: Se elimina la curación por turno de los buffs.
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

/**
 * @fileOverview Grimorio de Relevancia del Guerrero.
 * Define qué estadísticas son pertinentes para la clase Guerrero.
 * v4.0: Se mueve la regeneración vital a la categoría de 'buffs' como un poder
 * inherente de combate, separándolo de los HoTs que se aplican con habilidades.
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
    'curacionRegeneracionVitalPorTurno', 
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

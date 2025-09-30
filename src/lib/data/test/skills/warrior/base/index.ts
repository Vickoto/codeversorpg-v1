/**
 * @fileOverview Grimorio de Base del Guerrero (Activas).
 * Exporta todas las habilidades activas fundamentales del Guerrero.
 * v2.0: Se elimina 'Grito Desafiante' de la exportación base.
 */

import { CORTE_PODEROSO_BASE } from './power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './shield_bash';
import { BARRIDO_CICLONICO } from '../activas/cyclone_sweep';
import { SEGUNDO_ALIENTO } from '../activas/second_wind';
// Grito Desafiante ya no se exporta por defecto.


export const ALL_WARRIOR_BASE_SPELLS = [
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    BARRIDO_CICLONICO,
    SEGUNDO_ALIENTO,
];

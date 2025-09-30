/**
 * @fileOverview Grimorio de Base del Guerrero (Activas).
 * Exporta todas las habilidades activas fundamentales del Guerrero.
 */

import { CORTE_PODEROSO_BASE } from './power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './shield_bash';
import { BARRIDO_CICLONICO } from '../activas/cyclone_sweep';
import { SEGUNDO_ALIENTO } from '../activas/second_wind';
import { GRITO_DESAFIANTE } from '../activas/challenging_shout';


export const ALL_WARRIOR_BASE_SPELLS = [
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    BARRIDO_CICLONICO,
    SEGUNDO_ALIENTO,
    GRITO_DESAFIANTE,
];

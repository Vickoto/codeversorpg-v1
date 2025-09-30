/**
 * @fileoverview Papiro de mercancías del Tutor de Guerreros.
 * Unifica todas las habilidades vendibles para la clase Guerrero.
 * v2.0: Se añade el linaje completo de Segundo Aliento.
 */
import { VETERANO_DE_BATALLA } from './pasivas/veteran_of_battle';
import { VIGOR_INAGOTABLE } from './pasivas/tireless_vigor';
import { SEGUNDO_ALIENTO } from './activas/second_wind';
import { SEGUNDO_ALIENTO_PRO } from './activas/second_wind_pro';
import { SEGUNDO_ALIENTO_MAX } from './activas/second_wind_max';

export const ALL_WARRIOR_MERCHANT_SKILLS = [
    VETERANO_DE_BATALLA,
    VIGOR_INAGOTABLE,
    SEGUNDO_ALIENTO,
    SEGUNDO_ALIENTO_PRO,
    SEGUNDO_ALIENTO_MAX,
];

/**
 * @fileoverview Unifica y exporta todas las habilidades de mercader para el Guerrero.
 */

import { ALL_WARRIOR_MERCHANT_ACTIVE_SKILLS } from './activas';
import { ALL_WARRIOR_MERCHANT_PASSIVE_SKILLS } from './pasivas';

export const ALL_WARRIOR_MERCHANT_SKILLS = [
    ...ALL_WARRIOR_MERCHANT_ACTIVE_SKILLS,
    ...ALL_WARRIOR_MERCHANT_PASSIVE_SKILLS,
];

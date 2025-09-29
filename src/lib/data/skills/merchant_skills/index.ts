/**
 * @fileoverview Unifica y exporta todas las habilidades de mercader de todas las clases.
 * v2.0: Ahora exporta las habilidades del Guerrero.
 */

import { ALL_WARRIOR_MERCHANT_SKILLS } from './warrior';

// A medida que añadamos más clases, las agregaremos aquí.
export const ALL_MERCHANT_SKILLS = [
    ...ALL_WARRIOR_MERCHANT_SKILLS,
];

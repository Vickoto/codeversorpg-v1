/**
 * @fileOverview Grimorio de Prueba del Sacerdote.
 */

import type { Habilidad } from '@/lib/types';
import {
    LUZ_SANADORA, FE_INQUEBRANTABLE,
    CASTIGO_DIVINO, VOLUNTAD_DIVINA,
    CIRCULO_DE_SANACION, GUARDIAN_ESPIRITUAL
} from '@/lib/data/skills/priest';


export const ALL_PRIEST_SKILLS_TEST: Habilidad[] = [
    LUZ_SANADORA, FE_INQUEBRANTABLE,
    CASTIGO_DIVINO, VOLUNTAD_DIVINA,
    CIRCULO_DE_SANACION, GUARDIAN_ESPIRITUAL
];

export const PRIEST_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [LUZ_SANADORA, FE_INQUEBRANTABLE],
    5: [CASTIGO_DIVINO, VOLUNTAD_DIVINA],
    10: [CIRCULO_DE_SANACION, GUARDIAN_ESPIRITUAL],
};

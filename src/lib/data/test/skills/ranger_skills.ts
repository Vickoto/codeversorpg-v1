/**
 * @fileOverview Grimorio de Prueba del Guardabosques.
 */

import type { Habilidad } from '@/lib/types';
import {
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS, OJO_DE_HALCON
} from '@/lib/data/skills/ranger';


export const ALL_RANGER_SKILLS_TEST: Habilidad[] = [
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS, OJO_DE_HALCON
];

export const RANGER_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [DISPARO_PRECISO, INSTINTO_CAZADOR],
    5: [TIRO_TRIPLE, SUPERVIVIENTE],
    10: [LLUVIA_DE_FLECHAS, OJO_DE_HALCON],
};

/**
 * @fileOverview Grimorio de Prueba del Asesino.
 */

import type { Habilidad } from '@/lib/types';
import {
    ATAQUE_FURTIVO, PASO_SOMBRIO,
    CUCHILLO_ENVENENADO, MAESTRIA_EN_VENENOS,
    GOLPE_MORTAL, REFLEJOS_LETALES
} from '@/lib/data/skills/assassin';

export const ALL_ASSASSIN_SKILLS_TEST: Habilidad[] = [
    ATAQUE_FURTIVO, PASO_SOMBRIO,
    CUCHILLO_ENVENENADO, MAESTRIA_EN_VENENOS,
    GOLPE_MORTAL, REFLEJOS_LETALES
];

export const ASSASSIN_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ATAQUE_FURTIVO, PASO_SOMBRIO],
    5: [CUCHILLO_ENVENENADO, MAESTRIA_EN_VENENOS],
    10: [GOLPE_MORTAL, REFLEJOS_LETALES],
};

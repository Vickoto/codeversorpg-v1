/**
 * @fileOverview Grimorio de Prueba del Guerrero.
 */

import type { Habilidad } from '@/lib/types';
import {
    CORTE_PODEROSO, PIEL_DE_HIERRO,
    GRITO_DE_GUERRA, VETERANO_DE_BATALLA,
    BARRIDO_CICLONICO, INQUEBRANTABLE
} from '@/lib/data/skills/warrior';

export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    CORTE_PODEROSO, PIEL_DE_HIERRO,
    GRITO_DE_GUERRA, VETERANO_DE_BATALLA,
    BARRIDO_CICLONICO, INQUEBRANTABLE
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, PIEL_DE_HIERRO],
    5: [GRITO_DE_GUERRA, VETERANO_DE_BATALLA],
    10: [BARRIDO_CICLONICO, INQUEBRANTABLE],
};

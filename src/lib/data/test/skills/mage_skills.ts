/**
 * @fileOverview Grimorio de Prueba del Mago.
 * Se alinea con la nueva arquitectura modular de habilidades.
 */

import type { Habilidad } from '@/lib/types';
import { MAGE_SKILLS_1_10 } from '@/lib/data/skills/mage/1-10';
import { MAGE_SKILLS_11_20 } from '@/lib/data/skills/mage/11-20';
// Importaciones futuras para otros bloques de nivel

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = [
    ...MAGE_SKILLS_1_10,
    ...MAGE_SKILLS_11_20,
    // ...MAGE_SKILLS_21_30, etc.
];

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [MAGE_SKILLS_1_10[0], MAGE_SKILLS_1_10[1]],
    5: [MAGE_SKILLS_1_10[2], MAGE_SKILLS_1_10[3]],
    10: [MAGE_SKILLS_1_10[4], MAGE_SKILLS_1_10[5]],
    11: [MAGE_SKILLS_11_20[0], MAGE_SKILLS_11_20[1]],
    15: [MAGE_SKILLS_11_20[2], MAGE_SKILLS_11_20[3]],
    20: [MAGE_SKILLS_11_20[4], MAGE_SKILLS_11_20[5]],
};

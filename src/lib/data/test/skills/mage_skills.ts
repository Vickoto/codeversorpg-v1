/**
 * @fileOverview Grimorio de Prueba del Mago.
 * Se alinea con la nueva arquitectura modular de habilidades.
 */

import type { Habilidad } from '@/lib/types';
import { MAGE_SKILLS_1_10 } from '@/lib/data/skills/mage/1-10';
import { MAGE_SKILLS_11_20 } from '@/lib/data/skills/mage/11-20';
import { MAGE_SKILLS_21_30 } from '@/lib/data/skills/mage/21-30';
import { MAGE_SKILLS_31_40 } from '@/lib/data/skills/mage/31-40';
import { MAGE_SKILLS_41_50 } from '@/lib/data/skills/mage/41-50';

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = [
    ...MAGE_SKILLS_1_10,
    ...MAGE_SKILLS_11_20,
    ...MAGE_SKILLS_21_30,
    ...MAGE_SKILLS_31_40,
    ...MAGE_SKILLS_41_50,
];

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [MAGE_SKILLS_1_10[0], MAGE_SKILLS_1_10[1]],
    3: [MAGE_SKILLS_1_10[2], MAGE_SKILLS_1_10[3]],
    5: [MAGE_SKILLS_1_10[4], MAGE_SKILLS_1_10[5]],
    7: [MAGE_SKILLS_1_10[6], MAGE_SKILLS_1_10[7]],
    9: [MAGE_SKILLS_1_10[8], MAGE_SKILLS_1_10[9]],
    10: [MAGE_SKILLS_1_10[10], MAGE_SKILLS_1_10[11]],
    11: [MAGE_SKILLS_11_20[0], MAGE_SKILLS_11_20[1]],
    13: [MAGE_SKILLS_11_20[2], MAGE_SKILLS_11_20[3]],
    15: [MAGE_SKILLS_11_20[4], MAGE_SKILLS_11_20[5]],
    17: [MAGE_SKILLS_11_20[6], MAGE_SKILLS_11_20[7]],
    19: [MAGE_SKILLS_11_20[8], MAGE_SKILLS_11_20[9]],
    20: [MAGE_SKILLS_11_20[10], MAGE_SKILLS_11_20[11]],
    21: [MAGE_SKILLS_21_30[0], MAGE_SKILLS_21_30[1]],
    23: [MAGE_SKILLS_21_30[2], MAGE_SKILLS_21_30[3]],
    25: [MAGE_SKILLS_21_30[4], MAGE_SKILLS_21_30[5]],
    27: [MAGE_SKILLS_21_30[6], MAGE_SKILLS_21_30[7]],
    29: [MAGE_SKILLS_21_30[8], MAGE_SKILLS_21_30[9]],
    30: [MAGE_SKILLS_21_30[10], MAGE_SKILLS_21_30[11]],
    31: [MAGE_SKILLS_31_40[0], MAGE_SKILLS_31_40[1]],
    33: [MAGE_SKILLS_31_40[2], MAGE_SKILLS_31_40[3]],
    35: [MAGE_SKILLS_31_40[4], MAGE_SKILLS_31_40[5]],
    37: [MAGE_SKILLS_31_40[6], MAGE_SKILLS_31_40[7]],
    39: [MAGE_SKILLS_31_40[8], MAGE_SKILLS_31_40[9]],
    40: [MAGE_SKILLS_31_40[10], MAGE_SKILLS_31_40[11]],
    41: [MAGE_SKILLS_41_50[0], MAGE_SKILLS_41_50[1]],
    43: [MAGE_SKILLS_41_50[2], MAGE_SKILLS_41_50[3]],
    45: [MAGE_SKILLS_41_50[4], MAGE_SKILLS_41_50[5]],
    47: [MAGE_SKILLS_41_50[6], MAGE_SKILLS_41_50[7]],
    49: [MAGE_SKILLS_41_50[8], MAGE_SKILLS_41_50[9]],
    50: [MAGE_SKILLS_41_50[10], MAGE_SKILLS_41_50[11]],
};

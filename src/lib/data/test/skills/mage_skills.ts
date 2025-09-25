/**
 * @fileOverview Grimorio de Prueba del Mago.
 * Se alinea con la nueva arquitectura modular de habilidades.
 */

import type { Habilidad } from '@/lib/types';
import { MAGE_SKILLS_1_10, MAGE_SKILL_CHOICES_1_10 } from '@/lib/data/skills/mage/1-10';
import { MAGE_SKILLS_11_20, MAGE_SKILL_CHOICES_11_20 } from '@/lib/data/skills/mage/11-20';
import { MAGE_SKILLS_21_30, MAGE_SKILL_CHOICES_21_30 } from '@/lib/data/skills/mage/21-30';
// Los niveles superiores se omiten por ahora, siguiendo la nueva directiva.

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = [
    ...MAGE_SKILLS_1_10,
    ...MAGE_SKILLS_11_20,
    ...MAGE_SKILLS_21_30,
];

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    ...MAGE_SKILL_CHOICES_1_10,
    ...MAGE_SKILL_CHOICES_11_20,
    ...MAGE_SKILL_CHOICES_21_30,
};

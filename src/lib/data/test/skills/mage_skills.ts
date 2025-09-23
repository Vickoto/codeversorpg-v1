/**
 * @fileOverview Grimorio de Prueba del Mago.
 * Se alinea con la nueva arquitectura modular de habilidades.
 */

import type { Habilidad } from '@/lib/types';
import { MAGE_SKILLS_1_10 } from '@/lib/data/skills/mage/1-10';
// Importaciones futuras para otros bloques de nivel

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = [
    ...MAGE_SKILLS_1_10,
    // ...MAGE_SKILLS_11_20, etc.
];

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [MAGE_SKILLS_1_10[0], MAGE_SKILLS_1_10[1]],
    5: [MAGE_SKILLS_1_10[2], MAGE_SKILLS_1_10[3]],
    10: [MAGE_SKILLS_1_10[4], MAGE_SKILLS_1_10[5]],
    // Placeholder para futuras elecciones
};

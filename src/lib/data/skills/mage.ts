/**
 * @fileOverview Grimorio de Habilidades del Mago (Producción).
 * Define el árbol de habilidades completo para la clase Mago.
 */

import type { Habilidad } from '@/lib/types';
import { MAGE_SKILLS_1_10, MAGE_SKILL_CHOICES_1_10 } from './mage/1-10';
import { MAGE_SKILLS_11_20, MAGE_SKILL_CHOICES_11_20 } from './mage/11-20';
// Los niveles 21+ se reservan para especializaciones de clase (Piromante, Cronomante, etc.)

export const ALL_MAGE_SKILLS: Habilidad[] = [
    ...MAGE_SKILLS_1_10,
    ...MAGE_SKILLS_11_20,
];

export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    ...MAGE_SKILL_CHOICES_1_10,
    ...MAGE_SKILL_CHOICES_11_20,
};

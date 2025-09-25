/**
 * @fileOverview Grimorio de Prueba del Mago (Post-Refundación).
 * Refleja la nueva estructura de la Biblioteca Elemental.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES } from '@/lib/data/skills/mage';

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = ALL_MAGE_SKILLS;

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = MAGE_SKILL_CHOICES;

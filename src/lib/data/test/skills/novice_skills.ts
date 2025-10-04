/**
 * @fileOverview Grimorio de Prueba del Novato.
 * Ahora importa directamente desde el nuevo grimorio canónico del Novato.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';

export const ALL_NOVICE_SKILLS_TEST: Habilidad[] = ALL_NOVICE_SKILLS;
export const NOVICE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = NOVICE_SKILL_CHOICES;

/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v3.0 - La Maestría Ascendente).
 * Refleja el nuevo y completo arsenal del Guerrero, incluyendo evoluciones.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = ALL_WARRIOR_SKILLS;
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = WARRIOR_SKILL_CHOICES;

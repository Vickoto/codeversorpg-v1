/**
 * @fileOverview Este grimorio ha sido purgado por orden del Arquitecto.
 * Su poder residía en una estructura de datos obsoleta (`bono`) que causaba
 * corrupción. Las habilidades del Guerrero para el universo de pruebas ahora
 * se ensamblan exclusivamente desde los pergaminos de linaje en
 * `src/lib/data/test/skills/warrior_skills.ts`.
 */

import type { Habilidad } from '@/lib/types';

export const ALL_WARRIOR_SKILLS: Habilidad[] = [];
export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {};

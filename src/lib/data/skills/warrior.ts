/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Producción - Refundado).
 * Este grimorio ahora refleja la estructura canónica y estable del universo de pruebas,
 * importando las habilidades desde sus fuentes únicas para garantizar la consistencia.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_SKILLS_TEST, WARRIOR_SKILL_CHOICES_TEST } from '../test/skills/warrior_skills';

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    ...ALL_WARRIOR_SKILLS_TEST,
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    ...WARRIOR_SKILL_CHOICES_TEST
};

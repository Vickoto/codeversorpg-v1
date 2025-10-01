/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Producción - Post-Refundación).
 * Se ensamblan las habilidades desde la nueva Biblioteca Elemental.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_SKILLS_TEST, WARRIOR_SKILL_CHOICES_TEST } from '../test/skills/warrior_skills';


// A medida que añadamos elementos, los importaremos y uniremos aquí.
export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    ...ALL_WARRIOR_SKILLS_TEST,
];

// Aquí definiremos las elecciones que el jugador tiene en cada nivel de Job.
export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    ...WARRIOR_SKILL_CHOICES_TEST
};

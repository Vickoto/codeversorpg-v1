/**
 * @fileOverview Índice de Grimorios de Prueba.
 * Unifica todas las habilidades del universo de simulación.
 * v4.0: Se mueve la definición de NOVICE_SKILL_CHOICES_TEST aquí para romper dependencia circular.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS_TEST, WARRIOR_SKILL_CHOICES_TEST } from './warrior_skills';
import { ALL_MAGE_SKILLS_TEST, MAGE_SKILL_CHOICES_TEST } from './mage_skills';
import { ALL_PRIEST_SKILLS_TEST, PRIEST_SKILL_CHOICES_TEST } from './priest_skills';
import { ALL_RANGER_SKILLS_TEST, RANGER_SKILL_CHOICES_TEST } from './ranger_skills';
import { ALL_ASSASSIN_SKILLS_TEST, ASSASSIN_SKILL_CHOICES_TEST } from './assassin_skills';
import { ALL_SHARED_PASSIVES } from '../../skills/shared/passives';

// --- Agregación de Todas las Habilidades de Prueba ---
export const ALL_SKILLS_TEST: Habilidad[] = [
    ...ALL_NOVICE_SKILLS,
    ...ALL_WARRIOR_SKILLS_TEST,
    ...ALL_MAGE_SKILLS_TEST,
    ...ALL_PRIEST_SKILLS_TEST,
    ...ALL_RANGER_SKILLS_TEST,
    ...ALL_ASSASSIN_SKILLS_TEST,
    ...ALL_SHARED_PASSIVES,
].filter(Boolean);

// --- Mapa de Habilidades para Acceso Rápido ---
export const ALL_SKILLS_MAP: Record<string, Habilidad> = ALL_SKILLS_TEST.reduce((acc, skill) => {
    if (skill) {
      acc[skill.id] = skill;
    }
    return acc;
}, {} as Record<string, Habilidad>);


// --- ELECCIONES DE HABILIDAD DEL NOVATO (Prueba) ---
export const NOVICE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = NOVICE_SKILL_CHOICES;


// --- Agregación de Todas las Elecciones de Habilidad por Clase ---
export const ALL_SKILL_CHOICES = {
    Novato: NOVICE_SKILL_CHOICES_TEST,
    Guerrero: WARRIOR_SKILL_CHOICES_TEST,
    Mago: MAGE_SKILL_CHOICES_TEST,
    Sacerdote: PRIEST_SKILL_CHOICES_TEST,
    Guardabosques: RANGER_SKILL_CHOICES_TEST,
    Asesino: ASSASSIN_SKILL_CHOICES_TEST,
};

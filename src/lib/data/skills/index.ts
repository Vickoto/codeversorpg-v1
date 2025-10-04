/**
 * @fileOverview Índice de Grimorios (Producción).
 * Unifica todas las habilidades del juego real.
 * v2.0: Se integra el nuevo y completo grimorio del Novato.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from './novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from './warrior';
import { ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES } from './mage';
import { ALL_PRIEST_SKILLS, PRIEST_SKILL_CHOICES } from './priest';
import { ALL_RANGER_SKILLS, RANGER_SKILL_CHOICES } from './ranger';
import { ALL_ASSASSIN_SKILLS, ASSASSIN_SKILL_CHOICES } from './assassin';


// --- Agregación de Todas las Habilidades ---
export const ALL_SKILLS: Habilidad[] = [
    ...ALL_NOVICE_SKILLS,
    ...ALL_WARRIOR_SKILLS,
    ...ALL_MAGE_SKILLS,
    ...ALL_PRIEST_SKILLS,
    ...ALL_RANGER_SKILLS,
    ...ALL_ASSASSIN_SKILLS,
];

// --- Mapa de Habilidades para Acceso Rápido ---
export const ALL_SKILLS_MAP: Record<string, Habilidad> = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);

// --- Agregación de Todas las Elecciones de Habilidad por Clase ---
export const ALL_SKILL_CHOICES = {
    Novato: NOVICE_SKILL_CHOICES,
    Guerrero: WARRIOR_SKILL_CHOICES,
    Mago: MAGE_SKILL_CHOICES,
    Sacerdote: PRIEST_SKILL_CHOICES,
    Guardabosques: RANGER_SKILL_CHOICES,
    Asesino: ASSASSIN_SKILL_CHOICES,
};

export {
    ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES,
    ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES,
    ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES,
    ALL_PRIEST_SKILLS, PRIEST_SKILL_CHOICES,
    ALL_RANGER_SKILLS, RANGER_SKILL_CHOICES,
    ALL_ASSASSIN_SKILLS, ASSASSIN_SKILL_CHOICES
};

/**
 * @fileOverview Índice de Grimorios de Prueba.
 * Unifica todas las habilidades del universo de simulación.
 * v5.0: Se elimina la importación del grimorio de prueba del Guerrero, que fue purgado.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_MAGE_SKILLS_TEST, MAGE_SKILL_CHOICES_TEST } from './mage_skills';
import { ALL_PRIEST_SKILLS_TEST, PRIEST_SKILL_CHOICES_TEST } from './priest_skills';
import { ALL_RANGER_SKILLS_TEST, RANGER_SKILL_CHOICES_TEST } from './ranger_skills';
import { ALL_ASSASSIN_SKILLS_TEST, ASSASSIN_SKILL_CHOICES_TEST } from './assassin_skills';
import { ALL_SHARED_PASSIVES } from '../../skills/shared/passives';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { SEGUNDO_ALIENTO } from './warrior/base/second_wind';
import { FURIA_PORCENTUAL } from './warrior/passives/fury_percent';
import { VOLUNTAD_DEL_COLOSO } from './warrior/passives/colossus_will';
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';

// --- Agregación de Habilidades de Guerrero de Prueba (Reconstruido aquí) ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    SEGUNDO_ALIENTO,
    FURIA_PORCENTUAL,
    VOLUNTAD_DEL_COLOSO,
    SENTENCIA_DEL_ACERO,
].filter(Boolean);

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE, FURIA_PORCENTUAL],
    3: [GOLPE_DE_ESCUDO_BASE, VOLUNTAD_DEL_COLOSO],
    7: [SEGUNDO_ALIENTO],
    10: [SENTENCIA_DEL_ACERO],
};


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

/**
 * @fileOverview Unifica y exporta todos los grimorios de habilidades del juego.
 * Este es el índice canónico para acceder a cualquier habilidad.
 */

import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from './novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from './warrior';
import { ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES } from './mage';
import { ALL_PRIEST_SKILLS, PRIEST_SKILL_CHOICES } from './priest';
import { ALL_RANGER_SKILLS, RANGER_SKILL_CHOICES } from './ranger';
import { ALL_ASSASSIN_SKILLS, ASSASSIN_SKILL_CHOICES } from './assassin';
import type { Habilidad } from '@/lib/types';

export const ALL_SKILLS: Habilidad[] = [
    ...ALL_NOVICE_SKILLS,
    ...ALL_WARRIOR_SKILLS,
    ...ALL_MAGE_SKILLS,
    ...ALL_PRIEST_SKILLS,
    ...ALL_RANGER_SKILLS,
    ...ALL_ASSASSIN_SKILLS,
];

export const ALL_SKILLS_MAP: Record<string, Habilidad> = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


export {
    ALL_NOVICE_SKILLS,
    ALL_WARRIOR_SKILLS,
    ALL_MAGE_SKILLS,
    ALL_PRIEST_SKILLS,
    ALL_RANGER_SKILLS,
    ALL_ASSASSIN_SKILLS,
    NOVICE_SKILL_CHOICES,
    WARRIOR_SKILL_CHOICES,
    MAGE_SKILL_CHOICES,
    PRIEST_SKILL_CHOICES,
    RANGER_SKILL_CHOICES,
    ASSASSIN_SKILL_CHOICES
};

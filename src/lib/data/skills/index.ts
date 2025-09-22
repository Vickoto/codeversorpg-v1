/**
 * @fileOverview Unifica y exporta todos los grimorios de habilidades del juego.
 * Este es el índice canónico para acceder a cualquier habilidad.
 */

import { ALL_NOVICE_SKILLS } from './novice';
import { ALL_WARRIOR_SKILLS } from './warrior';
import { ALL_MAGE_SKILLS } from './mage';
import { ALL_PRIEST_SKILLS } from './priest';
import { ALL_RANGER_SKILLS } from './ranger';
import { ALL_ASSASSIN_SKILLS } from './assassin';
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
};

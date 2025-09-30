/**
 * @fileOverview Grimorio de Prueba del Mago (Refundado v300.0 - Senda de la Refinación).
 * Se mueven las habilidades .Pro al rango de nivel 11-19.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = ALL_MAGE_SKILLS;

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-fire-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-fire-passive-1')!],
    3: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-ice-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-ice-passive-1')!],
    5: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-lightning-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-lightning-passive-1')!],
    7: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-wind-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-ice-barrier')!],
    9: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-fire-aoe-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-wind-passive-1')!],
    10: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-fire-ultimate-1')!, ALL_MAGE_SKILLS.find(p => p.id === 'skill-mage-arcane-ultimate-passive-1')!],
    // --- Senda de la Refinación (.Pro) ---
    11: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-fire-2')!], // Ignis.Pro
    13: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-ice-2')!], // Glacies.Pro
    15: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-lightning-2')!], // Tonitrus.Pro
    17: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-wind-2')!], // Aura.Pro
    19: [ALL_MAGE_SKILLS.find(s => s.id === 'skill-mage-fire-aoe-2')!], // Muro de Fuego.Pro
    20: [],
    30: [],
};

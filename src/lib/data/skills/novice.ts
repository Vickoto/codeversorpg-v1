/**
 * @fileOverview Grimorio de Habilidades del Novato (Refundado).
 * Este es el nuevo lienzo donde se forjarán las habilidades del Novato
 * bajo la Ley de la Maestría Ascendente.
 */

import type { Habilidad } from '@/lib/types';

// Las nuevas habilidades y elecciones del Novato se forjarán aquí.
export const ALL_NOVICE_SKILLS: Habilidad[] = [];

export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {};

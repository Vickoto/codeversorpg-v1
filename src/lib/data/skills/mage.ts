/**
 * @fileOverview Grimorio de Habilidades del Mago (Producción - Post-Purga).
 * La estructura ha sido simplificada para esperar la nueva arquitectura de habilidades.
 */

import type { Habilidad } from '@/lib/types';

// Los grimorios por nivel han sido purgados.
// Se importará desde el nuevo códice unificado cuando esté listo.

export const ALL_MAGE_SKILLS: Habilidad[] = [];

export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {};

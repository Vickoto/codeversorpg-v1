/**
 * @fileOverview Grimorio del Guerrero (Purgado y Preparado)
 * Este archivo ha sido creado para estabilizar la Forja.
 * Las habilidades del Guerrero serán forjadas aquí cuando el Arquitecto lo ordene.
 */

import type { Habilidad } from '@/lib/types';

export const ALL_WARRIOR_SKILLS: Habilidad[] = [];
export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {};

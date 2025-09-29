/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Refundado - Lienzo en Blanco).
 * Este archivo ha sido purgado por orden del Arquitecto. Sobre estas cenizas,
 * forjaremos un nuevo sistema de sinergias entre habilidades activas puras y
 * talentos pasivos. La lógica anterior ha sido preservada en los Pergaminos del Recuerdo.
 */

import type { Habilidad } from '@/lib/types';

export const ALL_WARRIOR_SKILLS: Habilidad[] = [];
export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {};

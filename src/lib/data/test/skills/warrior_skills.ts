/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v4.0 - La Senda del Guerrero).
 * Refleja el nuevo árbol de habilidades estratégico para simulación.
 */

import type { Habilidad } from '@/lib/types';
import { 
    ALL_WARRIOR_SKILLS as ALL_WARRIOR_SKILLS_PROD,
    WARRIOR_SKILL_CHOICES as WARRIOR_SKILL_CHOICES_PROD
} from '@/lib/data/skills/warrior';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = ALL_WARRIOR_SKILLS_PROD;
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = WARRIOR_SKILL_CHOICES_PROD;

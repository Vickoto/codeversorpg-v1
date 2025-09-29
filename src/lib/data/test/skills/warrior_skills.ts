/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v252.0 - Sinergia Manifiesta).
 * Ahora refleja la nueva arquitectura que desacopla los efectos de las habilidades.
 */

import type { Habilidad } from '@/lib/types';
import { 
    ALL_WARRIOR_SKILLS as ALL_WARRIOR_SKILLS_PROD,
    WARRIOR_SKILL_CHOICES as WARRIOR_SKILL_CHOICES_PROD
} from '@/lib/data/skills/warrior';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = ALL_WARRIOR_SKILLS_PROD;
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = WARRIOR_SKILL_CHOICES_PROD;

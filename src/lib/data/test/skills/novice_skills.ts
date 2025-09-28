/**
 * @fileOverview Grimorio de Prueba del Novato (Refundado v225.0 - El Molde Vacío).
 * Se reintroduce la Daga Gélida con una estructura mínima.
 */

import type { Habilidad } from '@/lib/types';
import { 
    CHISPA_DE_FUEGO, 
    GOLPE_DE_ESCUDO,
    CORTE_RAPIDO, 
    LUZ_RESTAURADORA,
    EGIDA_TEMPORAL,
    DAGA_GELIDA, // Añadida de nuevo
    DAGA_ENVENENADA, 
    MANOS_RAPIDAS,
    DANZA_DE_ACERO, 
    ESFERA_DE_VITALIDAD,
} from '@/lib/data/skills/novice';


// --- LISTA COMPLETA Y ELECCIONES ---
export const ALL_NOVICE_SKILLS_TEST: Habilidad[] = [
    CHISPA_DE_FUEGO, GOLPE_DE_ESCUDO,
    CORTE_RAPIDO, LUZ_RESTAURADORA,
    EGIDA_TEMPORAL, DAGA_GELIDA,
    DAGA_ENVENENADA, MANOS_RAPIDAS,
    DANZA_DE_ACERO, ESFERA_DE_VITALIDAD
];

export const NOVICE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_FUEGO, GOLPE_DE_ESCUDO],
    3: [CORTE_RAPIDO, LUZ_RESTAURADORA],
    5: [EGIDA_TEMPORAL, DAGA_GELIDA],
    7: [DAGA_ENVENENADA, MANOS_RAPIDAS],
    10: [DANZA_DE_ACERO, ESFERA_DE_VITALIDAD],
};

/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v903.0 - La Purga del León).
 * Se purga la habilidad "Corazón de León" por orden del Arquitecto para limpiar el estado
 * del banco de pruebas de talentos.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
// El sistema de elecciones ha sido purgado y espera nuevas directivas.
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [FURIA_DEL_GUERRERO], // 'Furia del Guerrero' es la Ultimate Pasiva de nivel 10
    11: [],
    12: [],
    13: [],
    14: [],
    15: [],
    16: [],
    17: [],
    18: [],
    19: [],
    20: [],
};

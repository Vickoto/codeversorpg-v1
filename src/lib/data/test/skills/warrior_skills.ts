/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v902.0 - La Prueba Dual).
 * Se añade la habilidad pasiva "Corazón de León" para probar la sinergia multi-atributo.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/passives/lionheart';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
// El sistema de elecciones ha sido purgado y espera nuevas directivas.
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORAZON_DE_LEON],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [FURIA_DEL_GUERRERO], // 'Furia del Guerrero' es ahora la Ultimate Pasiva de nivel 10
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

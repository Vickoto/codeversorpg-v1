/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v909.0 - Purga de Furia).
 * Se elimina la habilidad "Furia por Porcentaje" de las elecciones de nivel para
 * integrarla directamente en el banco de pruebas de pasivas.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/lionheart';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
    CORTE_PODEROSO_BASE,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [
        CORTE_PODEROSO_BASE,
        CORAZON_DE_LEON,
    ],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [FURIA_DEL_GUERRERO],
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

/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v908.0 - La Furia Porcentual).
 * Se añade la habilidad "Furia por Porcentaje" como opción en el Nivel 2.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/lionheart';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { FURIA_PORCENTUAL } from './warrior/passives/fury_percent';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
    CORTE_PODEROSO_BASE,
    FURIA_PORCENTUAL,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [
        CORTE_PODEROSO_BASE,
        CORAZON_DE_LEON,
    ],
    2: [FURIA_PORCENTUAL],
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

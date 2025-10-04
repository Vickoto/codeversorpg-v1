/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v910.0 - Furia Porcentual).
 * Se re-introduce "Furia por Porcentaje" como una habilidad pasiva seleccionable en el nivel 2.
 * Se corrige el orden de activa/pasiva.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/lionheart';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { FURIA_PORCENTUAL } from './warrior/passives/fury_percent';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    FURIA_PORCENTUAL,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [
        CORTE_PODEROSO_BASE,
        CORAZON_DE_LEON,
    ],
    2: [GOLPE_DE_ESCUDO_BASE, FURIA_PORCENTUAL],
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

/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v914.0).
 * Se integran las 3 nuevas habilidades arquetípicas: Sentencia de Acero,
 * Voluntad del Coloso y Segundo Aliento (con HoT).
 */

import type { Habilidad } from '@/lib/types';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { SEGUNDO_ALIENTO } from './warrior/base/second_wind';
import { FURIA_PORCENTUAL } from './warrior/passives/fury_percent';
import { VOLUNTAD_DEL_COLOSO } from './warrior/passives/colossus_will';
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    SEGUNDO_ALIENTO,
    FURIA_PORCENTUAL,
    VOLUNTAD_DEL_COLOSO,
    SENTENCIA_DEL_ACERO,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE, FURIA_PORCENTUAL],
    3: [GOLPE_DE_ESCUDO_BASE, VOLUNTAD_DEL_COLOSO],
    7: [SEGUNDO_ALIENTO],
    10: [SENTENCIA_DEL_ACERO],
};

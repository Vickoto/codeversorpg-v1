/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v900.0 - Pax Vobiscum).
 * La estructura ha sido completamente purgada y reconstruida múltiples veces.
 * Esta versión final apunta a la estructura de archivos canónica y estable.
 */

import type { Habilidad } from '@/lib/types';

// --- ACTIVAS ---
import { CORTE_PODEROSO_BASE, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX } from './warrior/power_cleave';
import { GOLPE_DE_ESCUDO_BASE, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX } from './warrior/shield_bash';
import { BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX } from './warrior/cyclone_sweep';
import { SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX } from './warrior/second_wind';
import { GRITO_DESAFIANTE } from './warrior/challenging_shout';

// --- PASIVAS ---
import { ALL_WARRIOR_PASSIVES } from './warrior/passives';

// --- ULTIMATES ---
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';

export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    // Linajes Activos
    CORTE_PODEROSO_BASE, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX,
    GOLPE_DE_ESCUDO_BASE, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX,
    BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX,
    SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX,
    GRITO_DESAFIANTE,
    
    // Pasivas
    ...ALL_WARRIOR_PASSIVES,
    
    // Ultimates
    SENTENCIA_DEL_ACERO, CARGA_DEL_TIRANO, BALUARTE_ARCANO,
].filter(Boolean);

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE],
    2: [ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-passive-fury-1')!],
    3: [GOLPE_DE_ESCUDO_BASE, ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-passive-stun')!],
    5: [BARRIDO_CICLONICO, ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-iron-skin')!],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    9: [ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-colossus-will')!],
    10: [SENTENCIA_DEL_ACERO],
    14: [ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-battle-veteran')!],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
};

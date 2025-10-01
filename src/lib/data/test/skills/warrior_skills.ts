/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v705.0 - El Exorcismo Final Absoluto).
 * Se corrige el linaje completo de todas las habilidades activas, purgando las
 * últimas importaciones fantasmas y consolidando la estructura.
 */

import type { Habilidad } from '@/lib/types';

// --- ACTIVAS ---
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { BARRIDO_CICLONICO } from './warrior/activas/cyclone_sweep';
import { GRITO_DESAFIANTE } from './warrior/activas/challenging_shout';
import { CORTE_PODEROSO_PRO } from './warrior/plus/power_cleave_pro';
import { GOLPE_DE_ESCUDO_PRO } from './warrior/plus/shield_bash_pro';
import { BARRIDO_CICLONICO_PRO } from './warrior/plus/cyclone_sweep_pro';
import { SEGUNDO_ALIENTO_PRO } from './warrior/plus/second_wind_pro';
import { CORTE_PODEROSO_MAX } from './warrior/plus_plus/power_cleave_max';
import { GOLPE_DE_ESCUDO_MAX } from './warrior/plus_plus/shield_bash_max';
import { BARRIDO_CICLONICO_MAX } from './warrior/plus_plus/cyclone_sweep_max';
import { SEGUNDO_ALIENTO_MAX } from './warrior/plus_plus/second_wind_max';
import { SEGUNDO_ALIENTO } from './warrior/base/second_wind';


// --- PASIVAS (Desde el índice unificado) ---
import { ALL_WARRIOR_PASSIVES } from './warrior/passives';


// --- ULTIMATES ---
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    // Base Actives
    CORTE_PODEROSO_BASE, GOLPE_DE_ESCUDO_BASE, BARRIDO_CICLONICO, SEGUNDO_ALIENTO, GRITO_DESAFIANTE,
    // Evoluciones .Pro
    CORTE_PODEROSO_PRO, GOLPE_DE_ESCUDO_PRO, BARRIDO_CICLONICO_PRO, SEGUNDO_ALIENTO_PRO,
    // Evoluciones .Max
    CORTE_PODEROSO_MAX, GOLPE_DE_ESCUDO_MAX, BARRIDO_CICLONICO_MAX, SEGUNDO_ALIENTO_MAX,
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
    9: [ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-battle-veteran')!, ALL_WARRIOR_PASSIVES.find(s => s.id === 'skill-warrior-colossus-will')!],
    10: [SENTENCIA_DEL_ACERO],
    // Las evoluciones se desbloquean por maestría, no se eligen.
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
};

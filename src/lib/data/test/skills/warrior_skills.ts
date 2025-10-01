/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v600.0 - Unificación Final).
 * Se reconstruye por completo para eliminar todas las dependencias rotas y unificar la estructura.
 * Cada habilidad se importa desde su pergamino fuente canónico.
 */

import type { Habilidad } from '@/lib/types';

// --- ACTIVAS ---
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { BARRIDO_CICLONICO } from './warrior/activas/cyclone_sweep';
import { SEGUNDO_ALIENTO } from './warrior/activas/second_wind';
import { GRITO_DESAFIANTE } from './warrior/activas/challenging_shout';
import { CORTE_PODEROSO_PRO } from './warrior/plus/power_cleave_pro';
import { GOLPE_DE_ESCUDO_PRO } from './warrior/plus/shield_bash_pro';
import { BARRIDO_CICLONICO_PRO } from './warrior/plus/cyclone_sweep_pro';
import { CORTE_PODEROSO_MAX } from './warrior/plus_plus/power_cleave_max';
import { GOLPE_DE_ESCUDO_MAX } from './warrior/plus_plus/shield_bash_max';
import { BARRIDO_CICLONICO_MAX } from './warrior/plus_plus/cyclone_sweep_max';

// --- PASIVAS ---
import { FURIA_CONTROLADA } from './warrior/passives/fury';
import { IMPACTO_CONTUNDENTE } from './warrior/passives/stun';
import { PIEL_DE_HIERRO } from './warrior/passives/iron_skin';
import { VETERANO_DE_BATALLA } from './warrior/passives/veteran_of_battle';
import { VOLUNTAD_COLOSO } from './warrior/passives/colossus_will';
import { FURIA_CONTROLADA_PRO } from './warrior/passives/fury_pro';
import { PIEL_DE_HIERRO_PRO } from './warrior/passives/iron_skin_pro';
import { VETERANO_DE_BATALLA_PRO } from './warrior/passives/veteran_of_battle_pro';
import { VOLUNTAD_COLOSO_PRO } from './warrior/passives/colossus_will_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives/fury_max';
import { PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin_max';
import { VETERANO_DE_BATALLA_MAX } from './warrior/passives/veteran_of_battle_max';
import { VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will_max';

// --- ULTIMATES ---
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    // Base Actives
    CORTE_PODEROSO_BASE, GOLPE_DE_ESCUDO_BASE, BARRIDO_CICLONICO, SEGUNDO_ALIENTO, GRITO_DESAFIANTE,
    // Base Passives
    FURIA_CONTROLADA, IMPACTO_CONTUNDENTE, PIEL_DE_HIERRO, VETERANO_DE_BATALLA, VOLUNTAD_COLOSO,
    // Ultimates
    SENTENCIA_DEL_ACERO, CARGA_DEL_TIRANO, BALUARTE_ARCANO,
    // .Pro Evolutions
    CORTE_PODEROSO_PRO, GOLPE_DE_ESCUDO_PRO, BARRIDO_CICLONICO_PRO,
    FURIA_CONTROLADA_PRO, PIEL_DE_HIERRO_PRO, VETERANO_DE_BATALLA_PRO, VOLUNTAD_COLOSO_PRO,
    // .Max Evolutions
    CORTE_PODEROSO_MAX, GOLPE_DE_ESCUDO_MAX, BARRIDO_CICLONICO_MAX,
    FURIA_CONTROLADA_MAX, PIEL_DE_HIERRO_MAX, VETERANO_DE_BATALLA_MAX, VOLUNTAD_COLOSO_MAX,
].filter(Boolean);

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE],
    2: [FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO_BASE, IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    9: [VETERANO_DE_BATALLA, VOLUNTAD_COLOSO],
    10: [SENTENCIA_DEL_ACERO],
    // Evolutions are unlocked via mastery, not chosen at level up.
    // They are included here for completeness but the UI should handle their visibility.
    11: [CORTE_PODEROSO_PRO],
    12: [FURIA_CONTROLADA_PRO],
    13: [GOLPE_DE_ESCUDO_PRO],
    14: [VETERANO_DE_BATALLA_PRO],
    15: [BARRIDO_CICLONICO_PRO],
    16: [PIEL_DE_HIERRO_PRO],
    19: [VOLUNTAD_COLOSO_PRO],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
    21: [CORTE_PODEROSO_MAX],
    22: [FURIA_CONTROLADA_MAX],
    23: [GOLPE_DE_ESCUDO_MAX],
    24: [VETERANO_DE_BATALLA_MAX],
    25: [BARRIDO_CICLONICO_MAX],
    26: [PIEL_DE_HIERRO_MAX],
    29: [VOLUNTAD_COLOSO_MAX],
};

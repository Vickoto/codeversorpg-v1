/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Forjado v400.0).
 * Reconstruido desde cero para eliminar dependencias circulares y usar la
 * arquitectura modular de habilidades.
 */

import type { Habilidad } from '@/lib/types';

// Importaciones directas desde los pergaminos de habilidad
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { BARRIDO_CICLONICO } from './warrior/activas/cyclone_sweep';
import { SEGUNDO_ALIENTO } from './warrior/activas/second_wind';
import { GRITO_DESAFIANTE } from './warrior/activas/challenging_shout';

import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passivas';
import { PIEL_DE_HIERRO } from './warrior/passives/iron_skin';
import { VETERANO_DE_BATALLA } from './warrior/passives/veteran_of_battle';
import { VOLUNTAD_COLOSO } from './warrior/passives/colossus_will';

import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';

import { CORTE_PODEROSO_PRO } from './warrior/plus/power_cleave_pro';
import { GOLPE_DE_ESCUDO_PRO } from './warrior/plus/shield_bash_pro';
import { BARRIDO_CICLONICO_PRO } from './warrior/plus/cyclone_sweep_pro';
import { FURIA_CONTROLADA_PRO } from './warrior/passives/fury_pro';
import { PIEL_DE_HIERRO_PRO } from './warrior/passives/iron_skin_pro';
import { VETERANO_DE_BATALLA_PRO } from './warrior/passives/veteran_of_battle_pro';
import { VOLUNTAD_COLOSO_PRO } from './warrior/passives/colossus_will_pro';

import { CORTE_PODEROSO_MAX } from './warrior/plus_plus/power_cleave_max';
import { GOLPE_DE_ESCUDO_MAX } from './warrior/plus_plus/shield_bash_max';
import { BARRIDO_CICLONICO_MAX } from './warrior/plus_plus/cyclone_sweep_max';
import { FURIA_CONTROLADA_MAX } from './warrior/passives/fury_max';
import { PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin_max';
import { VETERANO_DE_BATALLA_MAX } from './warrior/passives/veteran_of_battle_max';
import { VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will_max';

export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    // Base
    CORTE_PODEROSO_BASE, GOLPE_DE_ESCUDO_BASE, BARRIDO_CICLONICO, SEGUNDO_ALIENTO, GRITO_DESAFIANTE,
    // Pasivas Base
    FURIA_CONTROLADA, IMPACTO_CONTUNDENTE, PIEL_DE_HIERRO, VETERANO_DE_BATALLA, VOLUNTAD_COLOSO,
    // Ultimates
    SENTENCIA_DEL_ACERO, CARGA_DEL_TIRANO, BALUARTE_ARCANO,
    // Pro
    CORTE_PODEROSO_PRO, GOLPE_DE_ESCUDO_PRO, BARRIDO_CICLONICO_PRO,
    FURIA_CONTROLADA_PRO, PIEL_DE_HIERRO_PRO, VETERANO_DE_BATALLA_PRO, VOLUNTAD_COLOSO_PRO,
    // Max
    CORTE_PODEROSO_MAX, GOLPE_DE_ESCUDO_MAX, BARRIDO_CICLONICO_MAX,
    FURIA_CONTROLADA_MAX, PIEL_DE_HIERRO_MAX, VETERANO_DE_BATALLA_MAX, VOLUNTAD_COLOSO_MAX,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE, FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO_BASE, IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    9: [VETERANO_DE_BATALLA, VOLUNTAD_COLOSO],
    10: [SENTENCIA_DEL_ACERO],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
    // Habilidades evolucionadas (.Pro, .Max) no son parte de las elecciones iniciales
    // Se desbloquean al alcanzar la maestría necesaria.
    11: [CORTE_PODEROSO_PRO],
    12: [FURIA_CONTROLADA_PRO],
    13: [GOLPE_DE_ESCUDO_PRO],
    14: [VETERANO_DE_BATALLA_PRO],
    15: [BARRIDO_CICLONICO_PRO],
    16: [PIEL_DE_HIERRO_PRO],
    // 17: [GRITO_DESAFIANTE_PRO], // Placeholder
    // 18: [SEGUNDO_ALIENTO_PRO], // Placeholder
    19: [VOLUNTAD_COLOSO_PRO],
    21: [CORTE_PODEROSO_MAX],
    22: [FURIA_CONTROLADA_MAX],
    23: [GOLPE_DE_ESCUDO_MAX],
    24: [VETERANO_DE_BATALLA_MAX],
    25: [BARRIDO_CICLONICO_MAX],
    26: [PIEL_DE_HIERRO_MAX],
    // 27: [GRITO_DESAFIANTE_MAX], // Placeholder
    // 28: [SEGUNDO_ALIENTO_MAX], // Placeholder
    29: [VOLUNTAD_COLOSO_MAX],
};

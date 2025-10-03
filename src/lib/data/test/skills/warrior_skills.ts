/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v900.3).
 * La lógica ha sido completamente reestructurada en archivos de linaje para
 * resolver la paradoja de los bonos pasivos y asegurar la estabilidad.
 */

import type { Habilidad } from '@/lib/types';

// --- ACTIVAS ---
import { CORTE_PODEROSO_BASE, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX } from './warrior/power_cleave';
import { GOLPE_DE_ESCUDO_BASE, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX } from './warrior/shield_bash';
import { BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX } from './warrior/cyclone_sweep';
import { SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX } from './warrior/second_wind';
import { GRITO_DESAFIANTE } from './warrior/challenging_shout';

// --- PASIVAS (Importación Directa) ---
import { FURIA_CONTROLADA, FURIA_CONTROLADA_PRO, FURIA_CONTROLADA_MAX } from './warrior/passives/fury';
import { VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX } from './warrior/passives/veteran';
import { IMPACTO_CONTUNDENTE } from './warrior/passives/stun';
import { PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin';
import { VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';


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
    FURIA_CONTROLADA, FURIA_CONTROLADA_PRO, FURIA_CONTROLADA_MAX,
    VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX,
    VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX,
    VIGOR_INAGOTABLE,
    
    // Ultimates
    SENTENCIA_DEL_ACERO, CARGA_DEL_TIRANO, BALUARTE_ARCANO,
].filter(Boolean);

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE],
    2: [FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO_BASE, IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    9: [VOLUNTAD_COLOSO, VIGOR_INAGOTABLE],
    10: [SENTENCIA_DEL_ACERO],
    14: [VETERANO_DE_BATALLA],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
};

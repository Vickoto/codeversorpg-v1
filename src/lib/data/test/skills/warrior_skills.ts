/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v900.9 - Prueba de Furia).
 * Se integra la nueva pasiva de prueba 'Furia del Guerrero'.
 */

import type { Habilidad } from '@/lib/types';

// --- ACTIVAS (Importadas de sus linajes) ---
import { CORTE_PODEROSO_BASE, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX } from './warrior/power_cleave';
import { GOLPE_DE_ESCUDO_BASE, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX } from './warrior/shield_bash';
import { BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX } from './warrior/cyclone_sweep';
import { SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX } from './warrior/second_wind';
import { GRITO_DESAFIANTE } from './warrior/challenging_shout';

// --- PASIVAS (Importadas de sus linajes) ---
import { FURIA_CONTROLADA, FURIA_CONTROLADA_PRO, FURIA_CONTROLADA_MAX } from './warrior/passives/fury';
import { VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX } from './warrior/passives/veteran';
import { IMPACTO_CONTUNDENTE } from './warrior/passives/stun';
import { PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin';
import { VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';


// --- ULTIMATES (Importadas de sus linajes) ---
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
    
    // Linajes Pasivos
    FURIA_CONTROLADA, FURIA_CONTROLADA_PRO, FURIA_CONTROLADA_MAX,
    VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX,
    VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX,
    VIGOR_INAGOTABLE,
    FURIA_DEL_GUERRERO,
    
    // Ultimates
    SENTENCIA_DEL_ACERO, CARGA_DEL_TIRANO, BALUARTE_ARCANO,
].filter(Boolean);

// El sistema de elecciones ha sido purgado. La adquisición ahora se basa en nivelRequerido.
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE, FURIA_DEL_GUERRERO],
    2: [FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO_BASE],
    4: [IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO],
    6: [PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    8: [VIGOR_INAGOTABLE],
    9: [VOLUNTAD_COLOSO],
    10: [SENTENCIA_DEL_ACERO],
    14: [VETERANO_DE_BATALLA],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
};

/**
 * @fileOverview Grimorio de Prueba del Guerrero (v315.0 - La Purga Definitiva).
 * Se elimina la importación rota de 'Inquebrantable' para corregir el error de compilación.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';
import { VETERANO_DE_BATALLA } from '@/lib/data/merchant/skills/warrior/pasivas/veteran_of_battle';
import { VOLUNTAD_COLOSO } from './warrior/passives/colossus_will';

import { CORTE_PODEROSO_PRO } from './warrior/plus/power_cleave_pro';
import { FURIA_CONTROLADA_PRO } from './warrior/passives/fury_pro';
import { GOLPE_DE_ESCUDO_PRO } from './warrior/plus/shield_bash_pro';
import { VETERANO_DE_BATALLA_PRO } from './warrior/passives/veteran_of_battle_pro';
import { VOLUNTAD_COLOSO_PRO } from './warrior/passives/colossus_will_pro';
import { SEGUNDO_ALIENTO_PRO } from './warrior/plus/second_wind_pro';
import { BARRIDO_CICLONICO_PRO } from './warrior/plus/cyclone_sweep_pro';

import { CORTE_PODEROSO_MAX } from './warrior/plus_plus/power_cleave_max';
import { FURIA_CONTROLADA_MAX } from './warrior/passives/fury_max';
import { GOLPE_DE_ESCUDO_MAX } from './warrior/plus_plus/shield_bash_max';
import { BARRIDO_CICLONICO_MAX } from './warrior/plus_plus/cyclone_sweep_max';
import { VETERANO_DE_BATALLA_MAX } from './warrior/passives/veteran_of_battle_max';
import { VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will_max';
import { SEGUNDO_ALIENTO_MAX } from '@/lib/data/merchant/skills/warrior/activas/second_wind_max';

import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';

const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Reduce pasivamente todo el daño físico recibido.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: {
        tipo: 'aumentoDefensaFisicaPorcentual',
        valorPorNivel: [5, 7, 9, 12, 15, 18, 22, 26, 30, 35],
    },
    maestria: {
        costeMejora: [3, 3, 4, 4, 5, 5, 6, 6, 7],
        efectosPorNivel: { valor: [5, 7, 9, 12, 15, 18, 22, 26, 30, 35] },
    },
};


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    VIGOR_INAGOTABLE,
    VETERANO_DE_BATALLA,
    VOLUNTAD_COLOSO,
    SENTENCIA_DEL_ACERO,
    INQUEBRANTABLE,
    // Skills .Pro
    CORTE_PODEROSO_PRO,
    FURIA_CONTROLADA_PRO,
    GOLPE_DE_ESCUDO_PRO,
    VETERANO_DE_BATALLA_PRO,
    VOLUNTAD_COLOSO_PRO,
    SEGUNDO_ALIENTO_PRO,
    BARRIDO_CICLONICO_PRO,
    // Skills .Max
    CORTE_PODEROSO_MAX,
    FURIA_CONTROLADA_MAX,
    GOLPE_DE_ESCUDO_MAX,
    BARRIDO_CICLONICO_MAX,
    VETERANO_DE_BATALLA_MAX,
    VOLUNTAD_COLOSO_MAX,
    SEGUNDO_ALIENTO_MAX,
    // Ultimates Lvl 20
    CARGA_DEL_TIRANO,
    BALUARTE_ARCANO,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash-1')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-cyclone-sweep-1')!],
    7: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-second-wind')!],
    8: [VIGOR_INAGOTABLE],
    9: [VOLUNTAD_COLOSO],
    10: [SENTENCIA_DEL_ACERO, INQUEBRANTABLE],
    // Niveles .Pro
    11: [CORTE_PODEROSO_PRO],
    12: [FURIA_CONTROLADA_PRO],
    13: [GOLPE_DE_ESCUDO_PRO],
    14: [VETERANO_DE_BATALLA],
    15: [BARRIDO_CICLONICO_PRO], 
    17: [SEGUNDO_ALIENTO_PRO],
    18: [VETERANO_DE_BATALLA_PRO],
    19: [VOLUNTAD_COLOSO_PRO],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
    // Niveles .Max
    21: [CORTE_PODEROSO_MAX],
    22: [FURIA_CONTROLADA_MAX],
    23: [GOLPE_DE_ESCUDO_MAX],
    24: [VETERANO_DE_BATALLA_MAX],
    25: [BARRIDO_CICLONICO_MAX],
    27: [SEGUNDO_ALIENTO_MAX],
    29: [VOLUNTAD_COLOSO_MAX],
    30: [],
};

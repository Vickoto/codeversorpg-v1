/**
 * @fileOverview Grimorio de Prueba del Guerrero (v326.0 - La Voluntad Manifiesta).
 * Se corrige la habilidad 'Inquebrantable' añadiendo la propiedad 'bono' que faltaba,
 * permitiendo que el Motor de Estadísticas aplique correctamente el aumento porcentual
 * a la Defensa Física. Se refactoriza 'Piel de Hierro' para coherencia.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passivas';
import { PIEL_DE_HIERRO } from './warrior/pasivas/iron_skin';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';
import { VETERANO_DE_BATALLA } from '@/lib/data/merchant/skills/warrior/pasivas/veteran_of_battle';
import { VOLUNTAD_COLOSO } from './warrior/passives/colossus_will';

import { CORTE_PODEROSO_PRO } from './warrior/plus/power_cleave_pro';
import { FURIA_CONTROLADA_PRO } from './warrior/passives/fury_pro';
import { GOLPE_DE_ESCUDO_PRO } from './warrior/plus/shield_bash_pro';
import { PIEL_DE_HIERRO_PRO } from './warrior/passives/iron_skin_pro';
import { VETERANO_DE_BATALLA_PRO } from './warrior/passives/veteran_of_battle_pro';
import { VOLUNTAD_COLOSO_PRO } from './warrior/passives/colossus_will_pro';
import { SEGUNDO_ALIENTO_PRO } from './warrior/plus/second_wind_pro';
import { BARRIDO_CICLONICO_PRO } from './warrior/plus/cyclone_sweep_pro';
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';

const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Tu determinación te convierte en una fortaleza. Aumenta permanentemente tu Defensa Física en un gran porcentaje.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: {
        tipo: 'aumentoDefensaFisicaPorcentual',
        valorPorNivel: [10, 15, 20, 25, 30, 35, 40, 45, 50, 60],
    },
    maestria: {
        costeMejora: [2, 3, 4, 4, 5, 5, 6, 7, 8],
        efectosPorNivel: { valor: [10, 15, 20, 25, 30, 35, 40, 45, 50, 60] },
    },
};


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO,
    VIGOR_INAGOTABLE,
    VETERANO_DE_BATALLA,
    VOLUNTAD_COLOSO,
    SENTENCIA_DEL_ACERO,
    INQUEBRANTABLE,
    // Skills .Pro
    CORTE_PODEROSO_PRO,
    FURIA_CONTROLADA_PRO,
    GOLPE_DE_ESCUDO_PRO,
    PIEL_DE_HIERRO_PRO,
    VETERANO_DE_BATALLA_PRO,
    VOLUNTAD_COLOSO_PRO,
    SEGUNDO_ALIENTO_PRO,
    BARRIDO_CICLONICO_PRO,
    // Ultimates Lvl 20
    CARGA_DEL_TIRANO,
    BALUARTE_ARCANO,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash-1')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-cyclone-sweep-1')!, PIEL_DE_HIERRO],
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
    16: [PIEL_DE_HIERRO_PRO],
    17: [SEGUNDO_ALIENTO_PRO],
    18: [VETERANO_DE_BATALLA_PRO],
    19: [VOLUNTAD_COLOSO_PRO],
    20: [CARGA_DEL_TIRANO, BALUARTE_ARCANO],
    30: [],
};

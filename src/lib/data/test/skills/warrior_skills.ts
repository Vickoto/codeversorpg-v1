/**
 * @fileOverview Grimorio de Prueba del Guerrero (v312.0 - La Ley de los Diez Niveles).
 * La habilidad Inquebrantable ahora tiene su progresión de maestría y costes correctamente
 * definidos hasta el nivel 10, corrigiendo el bug de mejora.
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
import { SENTENCIA_DEL_ACERO } from './warrior/ultimates/steels_sentence';
import { CARGA_DEL_TIRANO } from './warrior/ultimates/tyrant_charge';
import { BALUARTE_ARCANO } from './warrior/ultimates/bulwark';

const BARRIDO_CICLONICO_ULTIMATE: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-ultimate',
    nombre: 'Barrido Ciclónico (Ultimate)',
    descripcion: 'Un devastador ataque giratorio que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [80, 100, 125, 150, 180] },
    },
};

const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Aumenta pasivamente tu Defensa Física en un porcentaje.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: {
        tipo: 'aumentoDefensaFisicaPorcentual',
        valorPorNivel: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
    },
    maestria: {
        costeMejora: [2, 3, 3, 4, 4, 5, 5, 6, 7], // 9 valores para 10 niveles
        efectosPorNivel: { valor: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55] }, // 10 valores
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
    30: [],
};

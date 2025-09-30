/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v311.0 - El Camino Completo).
 * Se asignan las habilidades .Pro a los niveles 11-19 y las .Max a los niveles 21-29.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { FURIA_CONTROLADA_PRO } from './warrior/passives_pro/controlled_fury_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives_max/controlled_fury_max';
import { GRITO_DESAFIANTE, GRITO_DESAFIANTE_PRO, GRITO_DESAFIANTE_MAX } from './warrior/activas/challenging_shout';
import { PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin';
import { VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will';

const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento',
    descripcion: 'Recupera una pequeña cantidad de HP. Su efectividad aumenta con tu Vitalidad.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    maestria: {
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: {
            valor: [50, 65, 80, 100, 120],
            costeEnergia: [18, 20, 23, 26, 30]
        },
    },
};

const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    bono: {
        tipo: 'aumentoEnergiaPorcentual',
        valorPorNivel: ['5%', '8%', '11%', '15%', '20%']
    },
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['5%', '8%', '11%', '15%', '20%'] },
    },
};

const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-1',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que consume energía para golpear a todos los enemigos adyacentes.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { 
            valor: [30, 40, 50, 60, 75],
            costeEnergia: [18, 20, 22, 24, 27],
        },
    },
};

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
    descripcion: 'Reduce pasivamente todo el daño físico recibido.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5, 5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['3%', '4%', '5%', '6%', '7%', '8%', '9%', '10%', '12%', '15%'] },
    },
};


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    ...ALL_WARRIOR_PLUS_SPELLS,
    ...ALL_WARRIOR_PLUS_PLUS_SPELLS,
    FURIA_CONTROLADA,
    FURIA_CONTROLADA_PRO,
    FURIA_CONTROLADA_MAX,
    IMPACTO_CONTUNDENTE,
    BARRIDO_CICLONICO,
    GRITO_DESAFIANTE,
    GRITO_DESAFIANTE_PRO,
    GRITO_DESAFIANTE_MAX,
    PIEL_DE_HIERRO,
    PIEL_DE_HIERRO_PRO,
    PIEL_DE_HIERRO_MAX,
    VOLUNTAD_COLOSO,
    VOLUNTAD_COLOSO_PRO,
    VOLUNTAD_COLOSO_MAX,
    SEGUNDO_ALIENTO,
    VIGOR_INAGOTABLE,
    BARRIDO_CICLONICO_ULTIMATE,
    INQUEBRANTABLE,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    // --- NIVELES 1-9 ---
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO],
    7: [SEGUNDO_ALIENTO, GRITO_DESAFIANTE],
    8: [PIEL_DE_HIERRO],
    9: [VOLUNTAD_COLOSO],
    
    // --- DEFINITIVAS NIVEL 10 ---
    10: [BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE], 

    // --- NIVELES 11-19 (SENDA DE LA REFINACIÓN) ---
    11: [ALL_WARRIOR_PLUS_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-2')!],
    12: [FURIA_CONTROLADA_PRO],
    13: [ALL_WARRIOR_PLUS_SPELLS.find(s => s.id === 'skill-warrior-shield-bash-2')!],
    15: [GRITO_DESAFIANTE_PRO],
    16: [PIEL_DE_HIERRO_PRO],
    18: [VOLUNTAD_COLOSO_PRO],
    
    // --- DEFINITIVAS NIVEL 20 ---
    20: [], 

    // --- NIVELES 21-29 (SENDA DE LA MAESTRÍA) ---
    21: [ALL_WARRIOR_PLUS_PLUS_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-3')!],
    22: [FURIA_CONTROLADA_MAX],
    23: [ALL_WARRIOR_PLUS_PLUS_SPELLS.find(s => s.id === 'skill-warrior-shield-bash-3')!],
    25: [GRITO_DESAFIANTE_MAX],
    26: [PIEL_DE_HIERRO_MAX],
    28: [VOLUNTAD_COLOSO_MAX],

    // --- DEFINITIVAS NIVEL 30 ---
    30: [],
};

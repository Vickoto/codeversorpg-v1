/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v261.0 - El Vigor Renovado).
 * Se forja el linaje evolutivo completo de la habilidad "Segundo Aliento".
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { FURIA_CONTROLADA_PRO } from './warrior/passives_pro/controlled_fury_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives_max/controlled_fury_max';
import { SEGUNDO_ALIENTO_PRO } from './warrior/plus/second_wind_pro';
import { SEGUNDO_ALIENTO_MAX } from './warrior/plus_plus/second_wind_max';

// --- Habilidades de Nivel de Job 5 ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-1',
    nombre: 'Barrido Ciclónico()',
    descripcion: 'Un ataque giratorio que consume energía para golpear a todos los enemigos adyacentes. Evoluciona con la maestría.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-2',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [30, 40, 50, 60, 75],
            costeEnergia: [18, 20, 22, 24, 27],
        },
    },
};

export const BARRIDO_CICLONICO_PRO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-2',
    nombre: 'Barrido Ciclónico.Pro',
    descripcion: 'El radio y la fuerza de tu ataque aumentan, convirtiéndote en un vórtice de acero. Puede evolucionar a .Max.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-3',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [85, 95, 110, 125, 145],
            costeEnergia: [28, 31, 34, 38, 42],
        },
    },
};

export const BARRIDO_CICLONICO_MAX: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-3',
    nombre: 'Barrido Ciclónico.Max',
    descripcion: 'La manifestación definitiva de la técnica. Creas una tempestad de filos a tu alrededor, devastadora e imparable.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [160, 180, 205, 230, 260],
            costeEnergia: [45, 50, 55, 61, 68],
        },
    },
};

// --- Habilidades de Nivel de Job 6 ---
export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-battle-veteran',
    nombre: 'Veterano de Batalla',
    descripcion: 'Tu cuerpo se ha acostumbrado al rigor del combate, aumentando permanentemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 6,
    bono: {
        tipo: 'constitucion',
        valorPorNivel: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    },
};

// --- Habilidades de Nivel de Job 7 ---
export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento()',
    descripcion: 'Recupera una pequeña cantidad de HP. Su efectividad aumenta con tu Vitalidad.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-2',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [50, 65, 80, 100, 120],
            costeEnergia: [18, 20, 23, 26, 30]
        },
    },
};

// --- Habilidades de Nivel de Job 8 ---
export const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 8,
    bono: {
        tipo: 'aumentoEnergiaPorcentual',
        valorPorNivel: ['5%', '8%', '11%', '15%', '20%']
    },
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['5%', '8%', '11%', '15%', '20%'] },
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
    BARRIDO_CICLONICO_PRO,
    BARRIDO_CICLONICO_MAX,
    VETERANO_DE_BATALLA,
    SEGUNDO_ALIENTO,
    SEGUNDO_ALIENTO_PRO,
    SEGUNDO_ALIENTO_MAX,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO],
    6: [VETERANO_DE_BATALLA],
    7: [SEGUNDO_ALIENTO],
    8: [VIGOR_INAGOTABLE],
    10: [FURIA_CONTROLADA_PRO], // Se desbloquea automáticamente la evolución
    20: [FURIA_CONTROLADA_MAX], // Se desbloquea automáticamente la evolución
};

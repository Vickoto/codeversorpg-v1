/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v258.0 - El Camino del Torbellino).
 * Se añaden las habilidades de Nivel de Job 5 y 6.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { FURIA_CONTROLADA_PRO } from './warrior/passives_pro/controlled_fury_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives_max/controlled_fury_max';

// --- Habilidades de Nivel de Job 5 ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que consume una gran cantidad de energía para golpear a todos los enemigos adyacentes.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    costeEnergia: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 5], // Ejemplo de costes de PJ para mejorar
        efectosPorNivel: { valor: [30, 40, 50, 60, 75, 90] },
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


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    ...ALL_WARRIOR_PLUS_SPELLS,
    ...ALL_WARRIOR_PLUS_PLUS_SPELLS,
    FURIA_CONTROLADA,
    FURIA_CONTROLADA_PRO,
    FURIA_CONTROLADA_MAX,
    IMPACTO_CONTUNDENTE,
    BARRIDO_CICLONICO,
    VETERANO_DE_BATALLA,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO],
    6: [VETERANO_DE_BATALLA],
    10: [FURIA_CONTROLADA_PRO], // Se desbloquea automáticamente la evolución
    20: [FURIA_CONTROLADA_MAX], // Se desbloquea automáticamente la evolución
};

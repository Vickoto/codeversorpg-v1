/**
 * @fileOverview Grimorio de Habilidades del Guerrero.
 * Define el árbol de habilidades completo para la clase Guerrero.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-strike',
    nombre: 'Corte Poderoso',
    descripcion: 'Un golpe brutal que inflige daño masivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 1,
    costeEnergia: 12,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [30, 40, 50, 65, 80, 100] },
    },
};

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro',
    descripcion: 'Aumenta permanentemente la Defensa Física base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'defensaFisica', modificador: 1 }],
    maestria: {
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [2, 4, 6, 8, 11, 15] },
    },
};

// --- Habilidades de Nivel de Job 5 ---
export const GRITO_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-cry',
    nombre: 'Grito de Guerra',
    descripcion: 'Aumenta tu Fuerza durante 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 5,
    costeEnergia: 18,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['10%', '12%', '15%', '18%', '22%', '25%'] },
    },
};

export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-battle-veteran',
    nombre: 'Veterano de Batalla',
    descripcion: 'Aumenta permanentemente la Constitución base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'constitucion', modificador: 2 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: [2, 4, 6, 8, 10, 13] },
    },
};

// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-whirlwind',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'warrior',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.8 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [80, 100, 125, 155, 190, 230] },
    },
};

export const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Reduce pasivamente todo el daño físico recibido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 10,
    esUltimate: true,
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '6%', '7%'] },
    },
};

// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const HOJA_DEL_BERSERKER: Habilidad = {
    id: 'skill-warrior-berserker-blade',
    nombre: 'Hoja del Berserker',
    descripcion: 'Aumenta masivamente tu daño a costa de reducir tu defensa por 3 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 8,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['+50% Daño, -30% Defensa', '+60% Daño, -30% Defensa', '+70% Daño, -25% Defensa', '+80% Daño, -25% Defensa', '+100% Daño, -20% Defensa'] },
    },
};

export const ULTIMA_DEFENSA: Habilidad = {
    id: 'skill-warrior-last-stand',
    nombre: 'Última Defensa',
    descripcion: 'Te vuelves inmune al daño por 1 turno. Si tu HP es bajo, dura 2 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['Inmune 1 turno', 'Inmune 1 turno', 'Inmune 1 turno, recupera 5% HP', 'Inmune 1 turno, recupera 10% HP', 'Inmune 2 turnos'] },
    },
};


export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, PIEL_DE_HIERRO,
    GRITO_DE_GUERRA, VETERANO_DE_BATALLA,
    BARRIDO_CICLONICO, INQUEBRANTABLE,
    HOJA_DEL_BERSERKER, ULTIMA_DEFENSA
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, PIEL_DE_HIERRO],
    5: [GRITO_DE_GUERRA, VETERANO_DE_BATALLA],
    10: [BARRIDO_CICLONICO, INQUEBRANTABLE],
    20: [HOJA_DEL_BERSERKER, ULTIMA_DEFENSA],
};

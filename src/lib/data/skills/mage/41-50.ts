/**
 * @fileOverview Habilidades del Mago para los niveles 41 a 50.
 */

import type { Habilidad } from '@/lib/types';

// --- Nivel 41 ---
export const PRISMA_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-prism',
    nombre: 'Prisma Arcano',
    descripcion: 'Un rayo de luz que se refracta, golpeando a 1 objetivo principal y hasta 2 objetivos secundarios con daño reducido.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 41,
    costeMana: 55,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.9 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [150, 180, 210, 240, 270, 310] },
    },
};

export const SINTONIA_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-synthesis',
    nombre: 'Sintonía Elemental',
    descripcion: 'Tus hechizos de un elemento potencian al siguiente de un elemento diferente (Fuego -> Hielo -> Rayo).',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 41,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+5% daño', '+7% daño', '+9% daño', '+11% daño', '+14% daño', '+17% daño'] },
    },
};

// --- Nivel 43 ---
export const CAMPO_DE_ESTASIS: Habilidad = {
    id: 'skill-mage-stasis-field',
    nombre: 'Campo de Éstasis',
    descripcion: 'Crea un campo que reduce la velocidad de ataque de todos los enemigos durante 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 43,
    costeMana: 40,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['-10%', '-12%', '-15%', '-18%', '-22%', '-25%'] },
    },
};

export const MAESTRIA_CRITICA: Habilidad = {
    id: 'skill-mage-critical-mastery',
    nombre: 'Maestría Crítica',
    descripcion: 'Aumenta permanentemente tu probabilidad de golpe crítico con hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 43,
    escalaCon: [{atributo: 'probCritico', modificador: 1}],
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+1%', '+2%', '+3%', '+4%', '+5%', '+6%'] },
    },
};

// --- Nivel 45 ---
export const DESINTEGRAR: Habilidad = {
    id: 'skill-mage-disintegrate',
    nombre: 'Desintegrar',
    descripcion: 'Un rayo de energía pura que inflige daño masivo y reduce la defensa mágica del objetivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 45,
    costeMana: 60,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.5 }],
    maestria: {
        costeMejora: [5, 5, 6, 6, 7],
        efectosPorNivel: { valor: [200, 240, 280, 320, 370, 420] },
    },
};

export const TEJIDO_TEMPORAL: Habilidad = {
    id: 'skill-mage-temporal-weaving',
    nombre: 'Tejido Temporal',
    descripcion: 'Tus hechizos de daño en el tiempo (DoT) tienen una probabilidad de durar un turno adicional.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 45,
    maestria: {
        costeMejora: [3, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['10%', '15%', '20%', '25%', '30%', '35%'] },
    },
};

// --- Nivel 47 ---
export const REFLEJO_EXACTO: Habilidad = {
    id: 'skill-mage-spell-reflection',
    nombre: 'Reflejo Exacto',
    descripcion: 'Crea un escudo que devuelve el próximo hechizo de un solo objetivo al lanzador.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 47,
    costeMana: 50,
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: ['50% daño devuelto', '60%', '70%', '85%', '100%', '100% y aturde'] },
    },
};

export const PRESENCIA_DOMINANTE: Habilidad = {
    id: 'skill-mage-dominant-presence',
    nombre: 'Presencia Dominante',
    descripcion: 'Reduce pasivamente la defensa mágica de todos los enemigos al inicio del combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 47,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['-3%', '-4%', '-5%', '-6%', '-8%', '-10%'] },
    },
};

// --- Nivel 49 ---
export const METEORITO: Habilidad = {
    id: 'skill-mage-meteor',
    nombre: 'Meteorito',
    descripcion: 'Un único y masivo meteorito que cae sobre un enemigo, infligiendo daño de área a su alrededor.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo', // El AoE se calcula en la lógica de combate
    clase: 'mage',
    nivelRequerido: 49,
    costeMana: 70,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.2 }],
    maestria: {
        costeMejora: [5, 6, 6, 7, 8],
        efectosPorNivel: { valor: [300, 350, 400, 460, 530, 600] },
    },
};

export const SAVANT_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-savant',
    nombre: 'Savant Arcano',
    descripcion: 'Ganas un pequeño porcentaje de Inteligencia adicional de todas las fuentes (base, equipo, buffs).',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 49,
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['1%', '1.5%', '2%', '2.5%', '3%', '4%'] },
    },
};


// --- Nivel 50 (Ultimate) ---
export const ARMAGEDON: Habilidad = {
    id: 'skill-mage-armageddon',
    nombre: 'Armagedón',
    descripcion: 'Invoca el fin de los tiempos, infligiendo daño masivo de Fuego, Hielo y Rayo a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 50,
    reutilizacionEnTurnos: 20,
    escalaCon: [{ atributo: 'inteligencia', modificador: 5.0 }],
    maestria: {
        costeMejora: [8, 9, 10, 11, 13],
        efectosPorNivel: { valor: [500, 580, 670, 770, 880, 1000] },
    },
};

export const DISTORSION_TEMPORAL: Habilidad = {
    id: 'skill-mage-time-distortion',
    nombre: 'Distorsión Temporal',
    descripcion: 'Congela el tiempo para los enemigos por 1 turno, y acelera el tiempo para los aliados, otorgando regeneración de HP y Maná.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 50,
    esUltimate: true,
    reutilizacionEnTurnos: 18,
    maestria: {
        costeMejora: [8, 9, 10, 11, 13],
        efectosPorNivel: { valor: ['Regen 5%', 'Regen 7%', 'Regen 10%', 'Regen 10% + 1 turno extra para el Mago', 'Regen 15% + 1 turno extra para el Mago'] },
    },
};


export const MAGE_SKILLS_41_50: Habilidad[] = [
    PRISMA_ARCANO, SINTONIA_ELEMENTAL,
    CAMPO_DE_ESTASIS, MAESTRIA_CRITICA,
    DESINTEGRAR, TEJIDO_TEMPORAL,
    REFLEJO_EXACTO, PRESENCIA_DOMINANTE,
    METEORITO, SAVANT_ARCANO,
    ARMAGEDON, DISTORSION_TEMPORAL,
];

/**
 * @fileOverview Grimorio de Habilidades del Asesino.
 * Define el árbol de habilidades completo para la clase Asesino.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const ATAQUE_FURTIVO: Habilidad = {
    id: 'skill-assassin-stealth-attack',
    nombre: 'Ataque Furtivo',
    descripcion: 'Un ataque rápido y letal. Si se usa en el primer turno del combate, el daño se duplica.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 1,
    costeEnergia: 18,
    escalaCon: [{ atributo: 'agilidad', modificador: 1.2 }, { atributo: 'fuerza', modificador: 0.5 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [35, 45, 55, 65, 80, 100] },
    },
};

export const PASO_SOMBRIO: Habilidad = {
    id: 'skill-assassin-shadow-step',
    nombre: 'Paso Sombrío',
    descripcion: 'Aumenta permanentemente la Agilidad base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'agilidad', modificador: 2 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
    },
};

// --- Habilidades de Nivel de Job 5 ---
export const CUCHILLO_ENVENENADO: Habilidad = {
    id: 'skill-assassin-poison-knife',
    nombre: 'Cuchillo Envenenado',
    descripcion: 'Un ataque físico que tiene una alta probabilidad de aplicar Veneno por 3 turnos.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 5,
    costeEnergia: 22,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40, 45] },
    },
};

export const MAESTRIA_EN_VENENOS: Habilidad = {
    id: 'skill-assassin-poison-mastery',
    nombre: 'Maestría en Venenos',
    descripcion: 'Aumenta la efectividad y duración de tus venenos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 5,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['+5% daño', '+10% daño', '+15% daño', '+15% daño, +1 turno', '+20% daño, +1 turno', '+25% daño, +2 turnos'] },
    },
};

// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const GOLPE_MORTAL: Habilidad = {
    id: 'skill-assassin-mortal-strike',
    nombre: 'Golpe Mortal',
    descripcion: 'Inflige un daño masivo. Si el HP del enemigo está por debajo del 25%, el daño es letal.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 7,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.0 }, { atributo: 'destreza', modificador: 1.5 }],
    maestria: {
        nivel: 1,
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [200, 240, 280, 320, 370, 420] },
    },
};

export const REFLEJOS_LETALES: Habilidad = {
    id: 'skill-assassin-lethal-reflexes',
    nombre: 'Reflejos Letales',
    descripcion: 'Aumenta pasivamente el Daño Crítico.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 10,
    escalaCon: [{ atributo: 'dañoCritico', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['5%', '8%', '11%', '14%', '18%', '22%'] },
    },
};

export const ALL_ASSASSIN_SKILLS: Habilidad[] = [
    ATAQUE_FURTIVO, PASO_SOMBRIO,
    CUCHILLO_ENVENENADO, MAESTRIA_EN_VENENOS,
    GOLPE_MORTAL, REFLEJOS_LETALES
];

export const ASSASSIN_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [ATAQUE_FURTIVO, PASO_SOMBRIO],
    5: [CUCHILLO_ENVENENADO, MAESTRIA_EN_VENENOS],
    10: [GOLPE_MORTAL, REFLEJOS_LETALES],
};

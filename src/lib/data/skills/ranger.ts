/**
 * @fileOverview Grimorio de Habilidades del Guardabosques.
 * Define el árbol de habilidades completo para la clase Guardabosques.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const DISPARO_PRECISO: Habilidad = {
    id: 'skill-ranger-precise-shot',
    nombre: 'Disparo Preciso',
    descripcion: 'Un disparo bien apuntado con alta probabilidad de golpe crítico.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 1,
    costeEnergia: 12,
    escalaCon: [{ atributo: 'destreza', modificador: 1.4 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [25, 35, 45, 55, 65, 80] },
    },
};

export const INSTINTO_CAZADOR: Habilidad = {
    id: 'skill-ranger-hunter-instinct',
    nombre: 'Instinto de Cazador',
    descripcion: 'Aumenta permanentemente la Destreza base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'destreza', modificador: 2 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
    },
};

// --- Habilidades de Nivel de Job 5 ---
export const TIRO_TRIPLE: Habilidad = {
    id: 'skill-ranger-triple-shot',
    nombre: 'Tiro Triple',
    descripcion: 'Lanza 3 flechas en rápida sucesión, cada una con un 60% del daño normal.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 5,
    costeEnergia: 25,
    escalaCon: [{ atributo: 'agilidad', modificador: 0.8 }, { atributo: 'destreza', modificador: 0.8 }],
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40, 45] },
    },
};

export const SUPERVIVIENTE: Habilidad = {
    id: 'skill-ranger-survivor',
    nombre: 'Superviviente',
    descripcion: 'Aumenta permanentemente la probabilidad de Evasión.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 5,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '6%'] },
    },
};

// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const LLUVIA_DE_FLECHAS: Habilidad = {
    id: 'skill-ranger-arrow-rain',
    nombre: 'Lluvia de Flechas',
    descripcion: 'Dispara una andanada de flechas que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'ranger',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'destreza', modificador: 2.0 }],
    maestria: {
        nivel: 1,
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [70, 90, 115, 140, 170, 200] },
    },
};

export const OJO_DE_HALCON: Habilidad = {
    id: 'skill-ranger-hawk-eye',
    nombre: 'Ojo de Halcón',
    descripcion: 'Aumenta pasivamente la probabilidad de golpe crítico.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 10,
    escalaCon: [{ atributo: 'probCritico', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '7%'] },
    },
};

export const ALL_RANGER_SKILLS: Habilidad[] = [
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS, OJO_DE_HALCON
];

export const RANGER_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [DISPARO_PRECISO, INSTINTO_CAZADOR],
    5: [TIRO_TRIPLE, SUPERVIVIENTE],
    10: [LLUVIA_DE_FLECHAS, OJO_DE_HALCON],
};

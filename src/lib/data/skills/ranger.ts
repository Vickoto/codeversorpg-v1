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
    costeEnergia: 10,
    escalaCon: [{ atributo: 'destreza', modificador: 1.4 }],
    maestria: {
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
    costeEnergia: 22,
    escalaCon: [{ atributo: 'agilidad', modificador: 0.8 }, { atributo: 'destreza', modificador: 0.8 }],
    maestria: {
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
    esUltimate: true,
    escalaCon: [{ atributo: 'probCritico', modificador: 1 }],
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '7%'] },
    },
};

// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const DISPARO_MORTAL: Habilidad = {
    id: 'skill-ranger-mortal-shot',
    nombre: 'Disparo Mortal',
    descripcion: 'Un único disparo devastador. Ignora parte de la defensa enemiga y tiene una alta probabilidad de ser crítico.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 8,
    escalaCon: [{ atributo: 'destreza', modificador: 3.5 }],
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: [250, 300, 350, 400, 475, 550] },
    },
};

export const CAMUFLAJE: Habilidad = {
    id: 'skill-ranger-camouflage',
    nombre: 'Camuflaje',
    descripcion: 'Te vuelves invisible por 2 turnos, aumentando drásticamente tu evasión y asegurando que tu próximo ataque sea crítico.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 20,
    esUltimate: true,
    reutilizacionEnTurnos: 10,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['Evasión +50%', 'Evasión +60%', 'Evasión +70%', 'Evasión +80%', 'Evasión +100%'] },
    },
};

export const ALL_RANGER_SKILLS: Habilidad[] = [
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS, OJO_DE_HALCON,
    DISPARO_MORTAL, CAMUFLAJE
];

export const RANGER_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [DISPARO_PRECISO, INSTINTO_CAZADOR],
    5: [TIRO_TRIPLE, SUPERVIVIENTE],
    10: [LLUVIA_DE_FLECHAS, OJO_DE_HALCON],
    20: [DISPARO_MORTAL, CAMUFLAJE],
};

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
    costeEnergia: 15,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    maestria: {
        nivel: 1,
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
        nivel: 1,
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
    costeEnergia: 20,
    maestria: {
        nivel: 1,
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
        nivel: 1,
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
        nivel: 1,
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
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '6%', '7%'] },
    },
};

// ... y así sucesivamente hasta el nivel 22

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, PIEL_DE_HIERRO,
    GRITO_DE_GUERRA, VETERANO_DE_BATALLA,
    BARRIDO_CICLONICO, INQUEBRANTABLE
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, PIEL_DE_HIERRO],
    5: [GRITO_DE_GUERRA, VETERANO_DE_BATALLA],
    10: [BARRIDO_CICLONICO, INQUEBRANTABLE],
};

/**
 * @fileOverview Habilidades del Mago para los niveles 1 a 10.
 * RE-FORJADO: Ahora incluye las elecciones de habilidad para todos los niveles impares.
 * Bola de Fuego ahora tiene su efecto de Quemadura implementado con escalado dinámico.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Lanza una esfera de fuego que inflige daño y puede causar Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 1,
    costeMana: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectoSecundario: {
        tipo: 'DoT',
        efectoId: 'quemadura',
        probabilidad: 0.3,
        duracion: 3,
        dañoBase: 0, // El daño proviene del escalado
        escalaCon: [{ atributo: 'ataqueMagicoMin', modificador: 0.2 }], // Escala con el Ataque Mágico
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [40, 50, 60, 75, 90, 110] },
    },
};

export const MENTE_ARCANISTA: Habilidad = {
    id: 'skill-mage-arcanist-mind',
    nombre: 'Mente Arcanista',
    descripcion: 'Aumenta permanentemente el Maná máximo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'manaMax', modificador: 1 }],
    maestria: {
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [10, 20, 30, 45, 60, 80] },
    },
};

// --- Habilidades de Nivel de Job 3 ---
export const FLECHA_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-arrow',
    nombre: 'Flecha de Hielo',
    descripcion: 'Dispara un proyectil de hielo que inflige daño y ralentiza ligeramente al enemigo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 3,
    costeMana: 9,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectoSecundario: {
        tipo: 'Debuff',
        efectoId: 'ralentizar',
        probabilidad: 0.5,
        duracion: 2,
        stat: 'velocidadAtaque',
        valorFijo: '-10%',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [30, 40, 50, 60, 70, 85] },
    },
};

export const PIEL_DE_PIEDRA: Habilidad = {
    id: 'skill-mage-stone-skin',
    nombre: 'Piel de Piedra',
    descripcion: 'Aumenta permanentemente la Defensa Física base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 3,
    maestria: {
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: [2, 4, 6, 8, 10, 12] },
    },
};


// --- Habilidades de Nivel de Job 5 ---
export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un rayo de hielo que inflige daño y puede Congelar al enemigo por 1 turno.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 5,
    costeMana: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.4 }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [35, 45, 55, 65, 80, 100] },
    },
};

export const AFINIDAD_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-attunement',
    nombre: 'Afinidad Elemental',
    descripcion: 'Aumenta el daño de todos los hechizos elementales.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 5,
    maestria: {
        costeMejora: [2, 2, 3, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
    },
};

// --- Habilidades de Nivel de Job 7 ---
export const IGNICION: Habilidad = {
    id: 'skill-mage-ignite',
    nombre: 'Ignición',
    descripcion: 'Aplica un efecto de quemadura a un enemigo, infligiendo daño de fuego durante 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 7,
    costeMana: 15,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.8 }],
    efectoSecundario: {
        tipo: 'DoT',
        efectoId: 'quemadura',
        probabilidad: 1,
        duracion: 3,
        dañoBase: 15,
        escalaCon: [{ atributo: 'ataqueMagicoMin', modificador: 0.25 }]
    },
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: [10, 15, 20, 25, 30, 40] },
    },
};

export const RESERVA_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-reserve',
    nombre: 'Reserva de Maná',
    descripcion: 'Reduce pasivamente el coste de maná de todos los hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 7,
    maestria: {
        costeMejora: [2, 3, 4, 5, 6],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '7%'] },
    },
};

// --- Habilidades de Nivel de Job 9 ---
export const GLIFO_PARALIZANTE: Habilidad = {
    id: 'skill-mage-paralyzing-glyph',
    nombre: 'Glifo Paralizante',
    descripcion: 'Inscribe un glifo en el suelo. El próximo enemigo que ataque cuerpo a cuerpo tiene una probabilidad de ser aturdido.',
    tipo: 'Buff', // Es un buff para el mago, pero un debuff para el enemigo
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 9,
    costeMana: 18,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['25% prob.', '30% prob.', '35% prob.', '40% prob.', '50% prob.'] },
    },
};

export const CONCENTRACION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-concentration',
    nombre: 'Concentración Arcana',
    descripcion: 'Aumenta pasivamente la probabilidad de no ser interrumpido al lanzar hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 9,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['10%', '15%', '20%', '25%', '30%', '40%'] },
    },
};

// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-meteor-swarm',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una lluvia de rocas ígneas que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 6,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.5 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [150, 180, 215, 255, 300, 350] },
    },
};

export const ESCUDO_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-shield',
    nombre: 'Escudo de Maná',
    descripcion: 'Un porcentaje del daño recibido se absorbe del Maná en lugar del HP.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 10,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['10%', '12%', '14%', '16%', '18%', '20%'] },
    },
};

export const MAGE_SKILLS_1_10: Habilidad[] = [
    BOLA_DE_FUEGO, MENTE_ARCANISTA,
    FLECHA_DE_HIELO, PIEL_DE_PIEDRA,
    RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL,
    IGNICION, RESERVA_DE_MANA,
    GLIFO_PARALIZANTE, CONCENTRACION_ARCANA,
    LLUVIA_DE_METEOROS, ESCUDO_DE_MANA,
];

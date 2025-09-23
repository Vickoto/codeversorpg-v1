/**
 * @fileOverview Grimorio de Habilidades del Mago.
 * Define el árbol de habilidades completo para la clase Mago.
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
    maestria: {
        nivel: 1,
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
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [10, 20, 30, 45, 60, 80] },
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
        nivel: 1,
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
        nivel: 1,
        costeMejora: [2, 2, 3, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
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
        nivel: 1,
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
        nivel: 1,
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['10%', '12%', '14%', '16%', '18%', '20%'] },
    },
};

// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const SINGULARIDAD: Habilidad = {
    id: 'skill-mage-singularity',
    nombre: 'Singularidad',
    descripcion: 'Crea un agujero negro que inflige daño masivo y atrae a todos los enemigos, reduciendo su defensa.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
     escalaCon: [{ atributo: 'inteligencia', modificador: 4.0 }],
    maestria: {
        nivel: 1,
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: [300, 350, 400, 450, 500, 600] },
    },
};

export const CONOCIMIENTO_ANTIGUO: Habilidad = {
    id: 'skill-mage-ancient-knowledge',
    nombre: 'Conocimiento Antiguo',
    descripcion: 'Reduce el coste de Maná de todos los hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 20,
    maestria: {
        nivel: 1,
        costeMejora: [5, 5, 6, 6, 8],
        efectosPorNivel: { valor: ['5%', '7%', '9%', '12%', '15%', '20%'] },
    },
};


// --- Habilidades de Nivel de Job 30 ---
export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-lightning-bolt',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un relámpago que golpea a un enemigo, con probabilidad de reducir su defensa mágica.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 30,
    costeMana: 25,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.2 }],
    maestria: {
        nivel: 1,
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [120, 140, 160, 185, 210, 240] },
    },
};

export const PRESENCIA_ARCANICA: Habilidad = {
    id: 'skill-mage-arcanic-presence',
    nombre: 'Presencia Arcana',
    descripcion: 'Aumenta permanentemente la Inteligencia base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 30,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    maestria: {
        nivel: 1,
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: [5, 8, 11, 14, 17, 20] },
    },
};

// --- Habilidades de Nivel de Job 40 ---
export const MURO_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-wall',
    nombre: 'Muro de Hielo',
    descripcion: 'Aumenta la defensa física y mágica de todo el grupo por 2 turnos.',
    tipo: 'Buff',
    objetivo: 'Todos los Aliados',
    clase: 'mage',
    nivelRequerido: 40,
    costeMana: 40,
    maestria: {
        nivel: 1,
        costeMejora: [5, 5, 6, 6, 7],
        efectosPorNivel: { valor: ['+15%', '+18%', '+21%', '+25%', '+30%', '+35%'] },
    },
};

export const SABIDURIA_DEL_ARCHIMAGO: Habilidad = {
    id: 'skill-mage-archmage-wisdom',
    nombre: 'Sabiduría del Archimago',
    descripcion: 'Una parte del daño infligido se convierte en Maná.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 40,
    maestria: {
        nivel: 1,
        costeMejora: [5, 6, 6, 7, 7],
        efectosPorNivel: { valor: ['1%', '1.5%', '2%', '2.5%', '3%', '4%'] },
    },
};

// --- Habilidades de Nivel de Job 50 (Ultimate) ---
export const ARMAGEDON: Habilidad = {
    id: 'skill-mage-armageddon',
    nombre: 'Armagedón',
    descripcion: 'Un hechizo apocalíptico que inflige un daño inmenso a todos los enemigos pero te deja vulnerable.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 50,
    reutilizacionEnTurnos: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 6.0 }],
    maestria: {
        nivel: 1,
        costeMejora: [8, 9, 10, 11, 12],
        efectosPorNivel: { valor: [500, 600, 700, 800, 900, 1100] },
    },
};

export const DISTORSION_TEMPORAL: Habilidad = {
    id: 'skill-mage-time-warp',
    nombre: 'Distorsión Temporal',
    descripcion: 'Manipula el flujo del tiempo, otorgando a todos los aliados un turno extra inmediatamente.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Aliados',
    clase: 'mage',
    nivelRequerido: 50,
    reutilizacionEnTurnos: 15,
    maestria: {
        nivel: 1,
        costeMejora: [10, 10, 10, 10, 10],
        efectosPorNivel: { valor: [1,1,1,1,1,1] }, // El valor no importa, el efecto es binario
    },
};


export const ALL_MAGE_SKILLS: Habilidad[] = [
    BOLA_DE_FUEGO, MENTE_ARCANISTA,
    RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL,
    LLUVIA_DE_METEOROS, ESCUDO_DE_MANA,
    SINGULARIDAD, CONOCIMIENTO_ANTIGUO,
    DESCARGA_ELECTRICA, PRESENCIA_ARCANICA,
    MURO_DE_HIELO, SABIDURIA_DEL_ARCHIMAGO,
    ARMAGEDON, DISTORSION_TEMPORAL,
];

export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [BOLA_DE_FUEGO, MENTE_ARCANISTA],
    5: [RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL],
    10: [LLUVIA_DE_METEOROS, ESCUDO_DE_MANA],
    20: [SINGULARIDAD, CONOCIMIENTO_ANTIGUO],
    30: [DESCARGA_ELECTRICA, PRESENCIA_ARCANICA],
    40: [MURO_DE_HIELO, SABIDURIA_DEL_ARCHIMAGO],
    50: [ARMAGEDON, DISTORSION_TEMPORAL],
};

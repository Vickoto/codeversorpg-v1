/**
 * @fileOverview Grimorio de Habilidades del Novato.
 * Contiene todas las habilidades y elecciones de la clase Novato.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const PRIMEROS_PASOS: Habilidad = {
    id: 'skill-novice-first-steps',
    nombre: 'Primeros Pasos',
    descripcion: 'Un ataque básico y rápido. La base de todo aventurero.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 1,
    costeEnergia: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 2, 2, 2, 3, 3, 4],
        efectosPorNivel: {
            valor: [10, 12, 14, 16, 18, 20, 22, 24, 26, 30],
        },
    },
};

export const DETERMINACION_DEL_NOVATO: Habilidad = {
    id: 'skill-novice-determination',
    nombre: 'Determinación del Novato',
    descripcion: 'Aumenta permanentemente la Vitalidad base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'vitalidad', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 1, 1],
        efectosPorNivel: {
            valor: [1, 2, 3, 4, 5],
        },
    },
};

// --- Habilidades de Nivel de Job 3 ---
export const CURACION_BASICA: Habilidad = {
    id: 'skill-novice-basic-heal',
    nombre: 'Curación Básica',
    descripcion: 'Un pequeño pulso de energía que restaura una modesta cantidad de HP.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'novice',
    nivelRequerido: 3,
    costeMana: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: {
            valor: [25, 35, 45, 55, 65, 80],
        },
    },
};

export const FORTALEZA_INTERIOR: Habilidad = {
    id: 'skill-novice-inner-strength',
    nombre: 'Fortaleza Interior',
    descripcion: 'Aumenta permanentemente la Fuerza base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 1, 1],
        efectosPorNivel: {
            valor: [1, 2, 3, 4, 5],
        },
    },
};

// --- Habilidades de Nivel de Job 5 (Ultimate) ---
export const POTENCIAL_DESATADO: Habilidad = {
    id: 'skill-novice-unleashed-potential',
    nombre: 'Potencial Desatado',
    descripcion: 'Un único y devastador golpe que ignora parte de la defensa enemiga, fruto del potencial oculto del novato.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 5,
    reutilizacionEnTurnos: 5,
    escalaCon: [
        { atributo: 'fuerza', modificador: 2.0 },
        { atributo: 'inteligencia', modificador: 2.0 },
    ],
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: {
            valor: [100, 120, 140, 160, 180, 220],
        },
    },
};

export const SEGUNDO_AIREN: Habilidad = {
    id: 'skill-novice-second-wind',
    nombre: 'Segundo Aire',
    descripcion: 'Aumenta permanentemente el HP máximo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'hpMax', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 2],
        efectosPorNivel: {
            valor: ['+10 HP', '+20 HP', '+30 HP', '+40 HP', '+50 HP'],
        },
    },
};

// --- Habilidades de Nivel de Job 7 ---
export const GOLPE_DESESTABILIZADOR: Habilidad = {
    id: 'skill-novice-destabilizing-strike',
    nombre: 'Golpe Desestabilizador',
    descripcion: 'Un ataque preciso que tiene una pequeña probabilidad de reducir la defensa del enemigo por un corto tiempo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 7,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'destreza', modificador: 1.1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: {
            valor: [25, 30, 35, 40, 45, 55],
        },
    },
};

export const MENTE_AGUDA: Habilidad = {
    id: 'skill-novice-sharp-mind',
    nombre: 'Mente Aguda',
    descripcion: 'Aumenta permanentemente la Inteligencia base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 1, 1],
        efectosPorNivel: {
            valor: [1, 2, 3, 4, 5],
        },
    },
};

// --- Habilidades de Nivel de Job 9 ---
export const PROVOCACION: Habilidad = {
    id: 'skill-novice-taunt',
    nombre: 'Provocación',
    descripcion: 'Llamas la atención de un enemigo, obligándolo a atacarte. Aumenta tu defensa por un turno.',
    tipo: 'Buff',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 9,
    costeEnergia: 10,
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 2, 2, 2],
        efectosPorNivel: {
            valor: ['+10% Defensa', '+12% Defensa', '+14% Defensa', '+16% Defensa', '+20% Defensa'],
        },
    },
};

export const PERSPICACIA_DEL_AVENTURERO: Habilidad = {
    id: 'skill-novice-adventurer-insight',
    nombre: 'Perspicacia del Aventurero',
    descripcion: 'Aumenta permanentemente la probabilidad de encontrar objetos raros (Suerte).',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 9,
    escalaCon: [{ atributo: 'suerte', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 1, 1],
        efectosPorNivel: {
            valor: [1, 2, 3, 4, 5],
        },
    },
};


// --- Lista de Todas las Habilidades ---
export const ALL_NOVICE_SKILLS: Habilidad[] = [
    PRIMEROS_PASOS, DETERMINACION_DEL_NOVATO,
    CURACION_BASICA, FORTALEZA_INTERIOR,
    POTENCIAL_DESATADO, SEGUNDO_AIREN,
    GOLPE_DESESTABILIZADOR, MENTE_AGUDA,
    PROVOCACION, PERSPICACIA_DEL_AVENTURERO,
];

// --- Elecciones de Habilidad por Nivel de Job ---
export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [PRIMEROS_PASOS, DETERMINACION_DEL_NOVATO],
    3: [CURACION_BASICA, FORTALEZA_INTERIOR],
    5: [POTENCIAL_DESATADO, SEGUNDO_AIREN],
    7: [GOLPE_DESESTABILIZADOR, MENTE_AGUDA],
    9: [PROVOCACION, PERSPICACIA_DEL_AVENTURERO],
};

/**
 * @fileOverview Habilidades del Mago para los niveles 1 a 10.
 * RE-FORJADO: Implementa la arquitectura de "Habilidades de Esencia"
 * en una estructura de progresión en niveles impares.
 */

import type { Habilidad } from '@/lib/types';

// --- Nivel 1 ---
export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Lanza una esfera de fuego que inflige daño y tiene un 30% de probabilidad de aplicar Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 1,
    costeMana: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.3, duracion: 3 }],
    maestria: { costeMejora: [1, 2, 2, 3, 4], efectosPorNivel: { valor: [40, 50, 60, 75, 90, 110] } },
};

export const QUEMADURA: Habilidad = {
    id: 'skill-mage-burn-essence',
    nombre: 'Quemadura (Esencia)',
    descripcion: 'El grimorio que define el poder de tus quemaduras. Mejorar esta habilidad aumenta el daño por turno que infligen todos tus efectos de quemadura.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [10, 15, 20, 25, 30, 40] } },
};

// --- Nivel 3 ---
export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un rayo de hielo que inflige daño y puede aplicar Congelación Profunda. Puede ser potenciado por otras habilidades pasivas para aplicar efectos adicionales.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 3,
    costeMana: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 0.3, duracion: 3 }],
    puedeAplicar: ['vulnerabilidadHielo'],
    maestria: { costeMejora: [1, 2, 2, 3, 4], efectosPorNivel: { valor: [35, 45, 55, 65, 80, 100] } },
};

export const CONGELACION_PROFUNDA: Habilidad = {
    id: 'skill-mage-deep-freeze-essence',
    nombre: 'Congelación Profunda (Esencia)',
    descripcion: 'El estudio del frío absoluto. Aumenta el daño por turno de tus efectos de Congelación Profunda.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 3,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [8, 12, 16, 20, 25, 35] } },
};

// --- Nivel 5 ---
export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-shock',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un chispazo de energía que daña a un enemigo y puede aplicar Electrocución.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 5,
    costeMana: 15,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.25, duracion: 3 }],
    maestria: { costeMejora: [2, 2, 3, 3, 4], efectosPorNivel: { valor: [50, 65, 80, 95, 115, 140] } },
};

export const ELECTROCUION: Habilidad = {
    id: 'skill-mage-electrocution-essence',
    nombre: 'Electrocución (Esencia)',
    descripcion: 'Domina la tormenta interior. Aumenta el daño por turno de tus efectos de Electrocución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 5,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [12, 18, 24, 30, 38, 50] } },
};

// --- Nivel 7 ---
export const CORTE_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-slash',
    nombre: 'Corte de Viento',
    descripcion: 'Una hoja de viento afilada que inflige daño y puede causar Cuchillas de Viento.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 7,
    costeMana: 18,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }, { atributo: 'agilidad', modificador: 0.4 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'cuchillaViento', probabilidad: 0.35, duracion: 2 }],
    maestria: { costeMejora: [2, 3, 3, 4, 5], efectosPorNivel: { valor: [45, 58, 72, 88, 105, 125] } },
};

export const CUCHILLA_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-blade-essence',
    nombre: 'Cuchilla de Viento (Esencia)',
    descripcion: 'El arte de afilar el aire. Aumenta el daño por turno de tus efectos de Cuchilla de Viento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 7,
    maestria: { costeMejora: [2, 3, 4, 4, 5], efectosPorNivel: { valor: [15, 20, 26, 33, 42, 55] } },
};

// --- Nivel 9 ---
export const PULSO_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-pulse',
    nombre: 'Pulso Arcano',
    descripcion: 'Una onda de energía pura que daña al enemigo y puede aplicar Corrupción Arcana.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 9,
    costeMana: 22,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'corrupcionArcana', probabilidad: 0.2, duracion: 3 }],
    maestria: { costeMejora: [3, 3, 4, 5, 6], efectosPorNivel: { valor: [70, 85, 100, 120, 145, 170] } },
};

export const CORRUPCION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-corruption-essence',
    nombre: 'Corrupción Arcana (Esencia)',
    descripcion: 'Estudia la entropía del maná. Aumenta el daño por turno de tus efectos de Corrupción Arcana.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 9,
    maestria: { costeMejora: [3, 4, 4, 5, 5], efectosPorNivel: { valor: [20, 26, 33, 41, 50, 65] } },
};

// --- Nivel 10 (Ultimate) ---
export const TORMENTA_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-storm',
    nombre: 'Tormenta Elemental',
    descripcion: 'Un cataclismo que golpea a todos los enemigos con daño y tiene una probabilidad de aplicar Quemadura, Congelación Profunda y Electrocución.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 8,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.8 }],
    efectosSecundarios: [
        { tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.15, duracion: 2 },
        { tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 0.15, duracion: 2 },
        { tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.15, duracion: 2 },
    ],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [180, 220, 260, 300, 350, 400] },
    },
};

export const AFINIDAD_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-attunement',
    nombre: 'Afinidad Elemental',
    descripcion: 'Aumenta permanentemente el daño de todos tus hechizos elementales.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 10,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
    },
};


export const MAGE_SKILLS_1_10: Habilidad[] = [
    BOLA_DE_FUEGO, QUEMADURA,
    RAYO_DE_ESCARCHA, CONGELACION_PROFUNDA,
    DESCARGA_ELECTRICA, ELECTROCUION,
    CORTE_DE_VIENTO, CUCHILLA_DE_VIENTO,
    PULSO_ARCANO, CORRUPCION_ARCANA,
    TORMENTA_ELEMENTAL, AFINIDAD_ELEMENTAL,
];

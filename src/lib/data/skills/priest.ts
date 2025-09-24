/**
 * @fileOverview Grimorio de Habilidades del Sacerdote.
 * Define el árbol de habilidades completo para la clase Sacerdote.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const LUZ_SANADORA: Habilidad = {
    id: 'skill-priest-healing-light',
    nombre: 'Luz Sanadora',
    descripcion: 'Envuelve a un aliado en luz para restaurar HP.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 1,
    costeMana: 9,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.8 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [40, 55, 70, 90, 115, 145] },
    },
};

export const FE_INQUEBRANTABLE: Habilidad = {
    id: 'skill-priest-unwavering-faith',
    nombre: 'Fe Inquebrantable',
    descripcion: 'Aumenta permanentemente la Defensa Mágica.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'defensaMagica', modificador: 1 }],
    maestria: {
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [3, 5, 7, 10, 13, 17] },
    },
};

// --- Habilidades de Nivel de Job 5 ---
export const CASTIGO_DIVINO: Habilidad = {
    id: 'skill-priest-smite',
    nombre: 'Castigo Divino',
    descripcion: 'Golpea a un enemigo con poder sagrado.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'priest',
    nivelRequerido: 5,
    costeMana: 14,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [45, 60, 75, 90, 110, 130] },
    },
};

export const VOLUNTAD_DIVINA: Habilidad = {
    id: 'skill-priest-divine-will',
    nombre: 'Voluntad Divina',
    descripcion: 'Aumenta la potencia de todas tus curaciones.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 5,
    maestria: {
        costeMejora: [2, 2, 3, 4, 5],
        efectosPorNivel: { valor: ['3%', '5%', '7%', '9%', '12%', '15%'] },
    },
};

// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const CIRCULO_DE_SANACION: Habilidad = {
    id: 'skill-priest-circle-of-healing',
    nombre: 'Círculo de Sanación',
    descripcion: 'Crea un área de poder sagrado que cura a todos los aliados.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Aliados',
    clase: 'priest',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 6,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.2 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [100, 130, 165, 200, 240, 280] },
    },
};

export const GUARDIAN_ESPIRITUAL: Habilidad = {
    id: 'skill-priest-spirit-guardian',
    nombre: 'Guardián Espiritual',
    descripcion: 'Reduce pasivamente todo el daño mágico recibido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 10,
    esUltimate: true,
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: ['3%', '4%', '5%', '6%', '8%', '10%'] },
    },
};

// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const RESURRECCION: Habilidad = {
    id: 'skill-priest-resurrection',
    nombre: 'Resurrección',
    descripcion: 'Revive a un aliado caído con un porcentaje de su HP máximo.',
    tipo: 'Ultimate',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 15,
    maestria: {
        costeMejora: [6, 7, 8, 9, 12],
        efectosPorNivel: { valor: ['25%', '35%', '50%', '70%', '100%'] },
    },
};

export const ANGEL_DE_LA_GUARDA: Habilidad = {
    id: 'skill-priest-guardian-angel',
    nombre: 'Ángel de la Guarda',
    descripcion: 'Protege a un aliado. Si muere en los próximos 3 turnos, revive automáticamente con 50% de HP.',
    tipo: 'Ultimate',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 20,
    esUltimate: true,
    reutilizacionEnTurnos: 12,
    maestria: {
        costeMejora: [6, 7, 8, 9, 12],
        efectosPorNivel: { valor: ['HP: 50%', 'HP: 60%', 'HP: 70%', 'HP: 85%', 'HP: 100%'] },
    },
};

export const ALL_PRIEST_SKILLS: Habilidad[] = [
    LUZ_SANADORA, FE_INQUEBRANTABLE,
    CASTIGO_DIVINO, VOLUNTAD_DIVINA,
    CIRCULO_DE_SANACION, GUARDIAN_ESPIRITUAL,
    RESURRECCION, ANGEL_DE_LA_GUARDA
];

export const PRIEST_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [LUZ_SANADORA, FE_INQUEBRANTABLE],
    5: [CASTIGO_DIVINO, VOLUNTAD_DIVINA],
    10: [CIRCULO_DE_SANACION, GUARDIAN_ESPIRITUAL],
    20: [RESURRECCION, ANGEL_DE_LA_GUARDA],
};

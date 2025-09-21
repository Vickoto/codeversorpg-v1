/**
 * @fileOverview Grimorio del Guardabosques (Versión 2.1).
 * Calibrado con escalado de atributos correcto.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const DISPARO_PRECISO: Habilidad = {
    id: 'skill-ranger-precise-shot',
    nombre: 'Disparo Preciso',
    descripcion: 'Un ataque con alta probabilidad de crítico.',
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'destreza', modificador: 1.5 }],
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 1,
    costeEnergia: 18,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [40, 48, 56, 65, 75] }
    }
};

export const INSTINTO_CAZADOR: Habilidad = {
    id: 'skill-ranger-passive-hunter-instinct',
    nombre: 'Instinto de Cazador',
    descripcion: 'Tus sentidos agudizados aumentan tu Destreza permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'destreza', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 3 ---
export const TIRO_TRIPLE: Habilidad = {
    id: 'skill-ranger-triple-shot',
    nombre: 'Tiro Triple',
    descripcion: 'Lanza 3 flechas rápidas, cada una con un 60% del daño normal.',
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'agilidad', modificador: 0.6 }],
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 3,
    costeEnergia: 25,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [60, 65, 70, 75, 80] } // % del daño normal por flecha
    }
};

export const MOVIMIENTO_AGIL: Habilidad = {
    id: 'skill-ranger-passive-agile-movement',
    nombre: 'Movimiento Ágil',
    descripcion: 'Te mueves con la gracia de un depredador. Aumenta tu Agilidad permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'agilidad', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 5 ---
export const TRAMPA_DE_OSOS: Habilidad = {
    id: 'skill-ranger-bear-trap',
    nombre: 'Trampa de Osos',
    descripcion: 'Coloca una trampa. Si un enemigo ataca físicamente, queda aturdido por 1 turno y recibe daño.',
    tipo: 'Debuff',
    escalaCon: [{ atributo: 'destreza', modificador: 0.7 }],
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 5,
    costeEnergia: 20,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4],
      efectosPorNivel: { valor: [25, 35, 50] } // Daño de la trampa
    }
};

export const SUPERVIVIENTE: Habilidad = {
    id: 'skill-ranger-passive-survivor',
    nombre: 'Superviviente',
    descripcion: 'Conoces la naturaleza. Aumenta tu Constitución permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'constitucion', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 8 ---
export const FLECHA_VENENOSA: Habilidad = { id: 'skill-ranger-poison-arrow', nombre: 'Flecha Venenosa', descripcion: 'Una flecha que inflige daño en el tiempo.', tipo: 'Daño Físico', escalaCon: [{ atributo: 'destreza', modificador: 0.4 }], objetivo: 'Enemigo', clase: 'ranger', nivelRequerido: 8, costeEnergia: 22, maestria: { nivel: 1, costeMejora: [3,3,4,4,5], efectosPorNivel: { valor: [15,20,25,30,35] }}};
export const EXPERTO_EN_VENENOS: Habilidad = { id: 'skill-ranger-passive-poison-expert', nombre: 'Experto en Venenos', descripcion: 'Aumenta la duración y el daño de tus venenos.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'ranger', nivelRequerido: 8, maestria: { nivel: 1, costeMejora: [3,3,4,4,5], efectosPorNivel: { valor: [10,15,20,25,30] }}};


// --- Ultimate Nivel 10 ---
export const LLUVIA_DE_FLECHAS: Habilidad = {
    id: 'skill-ranger-ultimate-arrow-rain',
    nombre: 'Lluvia de Flechas',
    descripcion: 'Una andanada de flechas que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    escalaCon: [{ atributo: 'agilidad', modificador: 1.5 }],
    objetivo: 'Todos los Enemigos',
    clase: 'ranger',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 7,
    maestria: {
        nivel: 1,
        costeMejora: [5, 7],
        efectosPorNivel: { valor: [90, 120, 150] }
    }
};

// --- Elección Nivel 12 ---
export const OJO_DE_HALCON: Habilidad = { id: 'skill-ranger-hawk-eye', nombre: 'Ojo de Halcón', descripcion: 'Aumenta tu precisión y probabilidad de crítico por 3 turnos.', tipo: 'Buff', objetivo: 'Propio', clase: 'ranger', nivelRequerido: 12, costeEnergia: 30, maestria: { nivel: 1, costeMejora: [4,4,5,5,6], efectosPorNivel: { valor: [10,15,20,25,30] }}};
export const PIES_LIGEROS: Habilidad = { id: 'skill-ranger-passive-light-feet', nombre: 'Pies Ligeros', descripcion: 'Aumenta permanentemente tu Evasión.', tipo: 'Pasiva', escalaCon: [{ atributo: 'evasion', modificador: 1 }], objetivo: 'Propio', clase: 'ranger', nivelRequerido: 12, maestria: { nivel: 1, costeMejora: [4,4,5,5,6], efectosPorNivel: { valor: [2,3,4,5,7] }}};

// --- Elección Nivel 15 ---
export const DISPARO_DE_DISPERSION: Habilidad = { id: 'skill-ranger-spread-shot', nombre: 'Disparo de Dispersión', descripcion: 'Dispara un abanico de flechas que golpea a varios enemigos.', tipo: 'Daño Físico', escalaCon: [{ atributo: 'agilidad', modificador: 0.8 }], objetivo: 'Todos los Enemigos', clase: 'ranger', nivelRequerido: 15, costeEnergia: 40, maestria: { nivel: 1, costeMejora: [4,5,6], efectosPorNivel: { valor: [50, 60, 75] }}};
export const MAESTRIA_CON_EL_ARCO: Habilidad = { id: 'skill-ranger-passive-bow-mastery', nombre: 'Maestría con el Arco', descripcion: 'Aumenta el daño base de todos tus ataques con arco.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'ranger', nivelRequerido: 15, maestria: { nivel: 1, costeMejora: [4,5,6], efectosPorNivel: { valor: [5, 8, 12] }}};

// --- Elección Nivel 18 ---
export const FLECHA_SILENCIADORA: Habilidad = { id: 'skill-ranger-silencing-arrow', nombre: 'Flecha Silenciadora', descripcion: 'Un disparo que impide al enemigo usar habilidades por 2 turnos.', tipo: 'Debuff', objetivo: 'Enemigo', clase: 'ranger', nivelRequerido: 18, costeEnergia: 35, maestria: { nivel: 1, costeMejora: [5,6,7], efectosPorNivel: { valor: [2, 2, 3] }}};
export const CAMUFLAJE: Habilidad = { id: 'skill-ranger-passive-camouflage', nombre: 'Camuflaje', descripcion: 'Al inicio del combate, eres invisible, garantizando que tu primer ataque sea un golpe crítico.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'ranger', nivelRequerido: 18, maestria: { nivel: 1, costeMejora: [8], efectosPorNivel: { valor: [1] }}};

// --- Ultimate Nivel 20 ---
export const DISPARO_HALCON_MILENARIO: Habilidad = {
    id: 'skill-ranger-ultimate-millenium-hawk-shot',
    nombre: 'Disparo del Halcón Milenario',
    descripcion: 'Un único disparo imbuido con el espíritu de un depredador ancestral. Ignora la defensa del enemigo e inflige daño masivo.',
    tipo: 'Ultimate',
    escalaCon: [{ atributo: 'destreza', modificador: 3.0 }],
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 8,
    maestria: {
        nivel: 1,
        costeMejora: [10],
        efectosPorNivel: { valor: [300, 450] }
    }
};

// --- Elección Nivel 22 ---
export const DISPARO_MORTAL: Habilidad = { id: 'skill-ranger-mortal-shot', nombre: 'Disparo Mortal', descripcion: 'Un ataque con una pequeña probabilidad de derrotar instantáneamente a un enemigo no-jefe.', tipo: 'Daño Físico', objetivo: 'Enemigo', clase: 'ranger', nivelRequerido: 22, costeEnergia: 60, maestria: { nivel: 1, costeMejora: [8], efectosPorNivel: { valor: [5, 10] }}};
export const SENTIDOS_AGUDIZADOS: Habilidad = { id: 'skill-ranger-passive-sharpened-senses', nombre: 'Sentidos Agudizados', descripcion: 'Puedes ver los puntos débiles del enemigo, aumentando tu daño crítico permanentemente.', tipo: 'Pasiva', escalaCon: [{ atributo: 'dañoCritico', modificador: 1 }], objetivo: 'Propio', clase: 'ranger', nivelRequerido: 22, maestria: { nivel: 1, costeMejora: [8], efectosPorNivel: { valor: [10, 15] }}};


// --- Estructura de Elección de Habilidades ---
export const RANGER_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [DISPARO_PRECISO, INSTINTO_CAZADOR],
    3: [TIRO_TRIPLE, MOVIMIENTO_AGIL],
    5: [TRAMPA_DE_OSOS, SUPERVIVIENTE],
    8: [FLECHA_VENENOSA, EXPERTO_EN_VENENOS],
    12: [OJO_DE_HALCON, PIES_LIGEROS],
    15: [DISPARO_DE_DISPERSION, MAESTRIA_CON_EL_ARCO],
    18: [FLECHA_SILENCIADORA, CAMUFLAJE],
    22: [DISPARO_MORTAL, SENTIDOS_AGUDIZADOS],
};

// --- Exportación de todas las habilidades ---
export const ALL_RANGER_SKILLS: Habilidad[] = [
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, MOVIMIENTO_AGIL,
    TRAMPA_DE_OSOS, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS,
    FLECHA_VENENOSA, EXPERTO_EN_VENENOS,
    OJO_DE_HALCON, PIES_LIGEROS,
    DISPARO_DE_DISPERSION, MAESTRIA_CON_EL_ARCO,
    FLECHA_SILENCIADORA, CAMUFLAJE,
    DISPARO_HALCON_MILENARIO,
    DISPARO_MORTAL, SENTIDOS_AGUDIZADOS,
];

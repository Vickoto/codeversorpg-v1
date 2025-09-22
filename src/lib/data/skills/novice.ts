/**
 * @fileOverview Grimorio del Novato (Versión 3.2).
 * Se corrige el objetivo de Vendaje Rápido para permitir la selección de objetivo.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Nivel 1 (Automáticas) ---
export const PRIMEROS_PASOS: Habilidad = {
    id: 'skill-novice-first-steps',
    nombre: 'Primeros Pasos',
    descripcion: 'Un ataque físico simple pero fiable. El comienzo de todo viaje.',
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'fuerza', modificador: 0.5 }],
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2, 3],
      efectosPorNivel: { valor: [15, 18, 22, 26, 30] }
    }
};

export const DETERMINACION_DEL_NOVATO: Habilidad = {
    id: 'skill-novice-passive-determination',
    nombre: 'Determinación del Novato',
    descripcion: 'Tu voluntad de aprender te fortalece. Aumenta tu Vitalidad permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'vitalidad', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 1,
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 2 ---
export const VENDAJE_RAPIDO: Habilidad = {
    id: 'skill-novice-quick-bandage',
    nombre: 'Vendaje Rápido',
    descripcion: 'Usa conocimientos básicos de primeros auxilios para restaurar una pequeña cantidad de HP.',
    tipo: 'Curación',
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.3 }],
    objetivo: 'Aliado',
    clase: 'novice',
    nivelRequerido: 2,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [25, 35, 45, 60, 75] }
    }
};

export const MENTE_AGIL: Habilidad = {
    id: 'skill-novice-passive-agile-mind',
    nombre: 'Mente Ágil',
    descripcion: 'Aprendes a anticipar los problemas. Aumenta tu Agilidad permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'agilidad', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 2,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: [1, 2, 3, 4, 5] }
    }
};

// --- Elección Nivel 4 ---
export const OBSERVAR_AL_ENEMIGO: Habilidad = {
    id: 'skill-novice-observe',
    nombre: 'Observar al Enemigo',
    descripcion: 'Estudias a tu oponente, encontrando un punto débil y reduciendo su Defensa Física por 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 4,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 4],
      efectosPorNivel: { valor: [15, 18, 22, 26, 30] } // % de reducción
    }
};

export const VOLUNTAD_DE_ACERO: Habilidad = {
    id: 'skill-novice-passive-steel-will',
    nombre: 'Voluntad de Acero',
    descripcion: 'Tu determinación se manifiesta como fuerza física. Aumenta tu Fuerza permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'fuerza', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [1, 2, 3, 4, 5] }
    }
};


// --- Habilidad Ultimate (Nivel 5) ---
export const GOLPE_DE_SUERTE: Habilidad = {
    id: 'skill-novice-ultimate-lucky-strike',
    nombre: 'Golpe de Suerte',
    descripcion: 'Reúnes toda tu concentración y suerte en un único ataque que garantiza un golpe crítico.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'novice',
    reutilizacionEnTurnos: 6,
    nivelRequerido: 5, // Cambiado según directiva
    maestria: {
      nivel: 1,
      costeMejora: [3, 5],
      efectosPorNivel: { 
        valor: ["6 turnos", "5 turnos", "4 turnos"]
      }
    }
};


// --- Estructura de Elección de Habilidades ---
export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [PRIMEROS_PASOS, DETERMINACION_DEL_NOVATO], // Ambas se aprenden automáticamente
    2: [VENDAJE_RAPIDO, MENTE_AGIL],
    4: [OBSERVAR_AL_ENEMIGO, VOLUNTAD_DE_ACERO],
};


// --- Exportación de todas las habilidades ---
export const ALL_NOVICE_SKILLS: Habilidad[] = [
    PRIMEROS_PASOS,
    DETERMINACION_DEL_NOVATO,
    VENDAJE_RAPIDO,
    MENTE_AGIL,
    OBSERVAR_AL_ENEMIGO,
    VOLUNTAD_DE_ACERO,
    GOLPE_DE_SUERTE,
];

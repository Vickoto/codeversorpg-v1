/**
 * @fileOverview Grimorio del Sacerdote.
 * Define el árbol de habilidades para la clase Sacerdote, con una clara
 * dicotomía entre Sanación y Castigo.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const LUZ_SANADORA: Habilidad = {
    id: 'skill-priest-healing-light',
    nombre: 'Luz Sanadora',
    descripcion: 'Una ráfaga de luz que restaura una cantidad moderada de HP a un aliado.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 1,
    costeMana: 25,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [60, 75, 90, 110, 130] }
    }
};

export const FE_INQUEBRANTABLE: Habilidad = {
    id: 'skill-priest-passive-unwavering-faith',
    nombre: 'Fe Inquebrantable',
    descripcion: 'Tu devoción te protege. Aumenta tu Defensa Mágica permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [10, 15, 20, 25, 30] }
    }
};

// --- Elección Nivel 3 ---
export const CASTIGO_DIVINO: Habilidad = {
    id: 'skill-priest-smite',
    nombre: 'Castigo Divino',
    descripcion: 'Golpea a un enemigo con energía sagrada, infligiendo daño mágico.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'priest',
    nivelRequerido: 3,
    costeMana: 20,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [45, 55, 65, 75, 90] }
    }
};

export const ALMA_CARITATIVA: Habilidad = {
    id: 'skill-priest-passive-charitable-soul',
    nombre: 'Alma Caritativa',
    descripcion: 'Tus curaciones son más efectivas. Aumenta la potencia de tus hechizos de curación en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [5, 8, 11, 14, 18] } // % de aumento
    }
};

// --- Elección Nivel 5 ---
export const REGENERACION: Habilidad = {
    id: 'skill-priest-regeneration',
    nombre: 'Regeneración',
    descripcion: 'Bendice a un aliado, restaurando una pequeña cantidad de HP durante 3 turnos.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 5,
    costeMana: 35,
    maestria: {
      nivel: 1,
      costeMejora: [3, 3, 4, 4, 5],
      efectosPorNivel: { valor: [20, 25, 30, 35, 40] } // Cura por turno
    }
};

export const DISCIPLINA_DIVINA: Habilidad = {
    id: 'skill-priest-passive-divine-discipline',
    nombre: 'Disciplina Divina',
    descripcion: 'Tu entrenamiento te permite conservar energía. Reduce el coste de maná de tus hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [3, 3, 4, 4, 5],
      efectosPorNivel: { valor: [3, 5, 7, 9, 12] } // % de reducción
    }
};

// --- Habilidad Ultimate (Nivel 10) ---
export const RESURRECCION: Habilidad = {
    id: 'skill-priest-ultimate-resurrection',
    nombre: 'Resurrección',
    descripcion: 'Un milagro divino que devuelve a un aliado caído a la vida con un 25% de su HP. No se puede usar en combate.',
    tipo: 'Ultimate',
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 0, // Fuera de combate
    maestria: {
        nivel: 1,
        costeMejora: [8],
        efectosPorNivel: { valor: ["25%", "50%"] }
    }
};

// --- Estructura de Elección de Habilidades ---
export const PRIEST_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [LUZ_SANADORA, FE_INQUEBRANTABLE],
    3: [CASTIGO_DIVINO, ALMA_CARITATIVA],
    5: [REGENERACION, DISCIPLINA_DIVINA],
};

// --- Exportación de todas las habilidades ---
export const ALL_PRIEST_SKILLS: Habilidad[] = [
    LUZ_SANADORA, FE_INQUEBRANTABLE,
    CASTIGO_DIVINO, ALMA_CARITATIVA,
    REGENERACION, DISCIPLINA_DIVINA,
    RESURRECCION,
];

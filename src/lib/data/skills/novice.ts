/**
 * @fileOverview Define las habilidades iniciales para la clase "Novato".
 */

import type { Habilidad } from '@/lib/types';

export const ATAQUE_BASICO: Habilidad = {
    id: 'skill-novice-basic-attack',
    nombre: 'Ataque Básico',
    descripcion: 'Un simple ataque físico. No consume PP.',
    costePP: 0,
    tipo: 'Daño Físico',
    valor: 10,
    objetivo: 'Enemigo',
    clase: 'any',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2],
      efectosPorNivel: {
        valor: [10, 12, 14, 16, 18]
      }
    }
};

export const ESTUDIAR_MANUAL: Habilidad = {
    id: 'skill-novice-study',
    nombre: 'Estudiar Manual',
    descripcion: 'Aumenta temporalmente la Inteligencia del usuario.',
    costePP: 4,
    tipo: 'Buff',
    valor: 10, // 10% de aumento
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 2,
     maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [10, 12, 15, 18, 22]
      }
    }
};

export const GOLPE_CONCENTRADO: Habilidad = {
    id: 'skill-novice-focused-strike',
    nombre: 'Golpe Concentrado',
    descripcion: 'Un ataque físico que requiere concentración, pero inflige más daño.',
    costePP: 3,
    tipo: 'Daño Físico',
    valor: 25,
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 2,
     maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2],
      efectosPorNivel: {
        valor: [25, 30, 35, 40, 48]
      }
    }
};

export const PRIMEROS_AUXILIOS: Habilidad = {
    id: 'skill-novice-first-aid',
    nombre: 'Primeros Auxilios',
    descripcion: 'Restaura una pequeña cantidad de HP.',
    costePP: 5,
    tipo: 'Curación',
    valor: 30,
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
     maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [30, 40, 50, 65, 80]
      }
    }
};

export const PASO_RAPIDO: Habilidad = {
    id: 'skill-novice-quick-step',
    nombre: 'Paso Rápido',
    descripcion: 'Aumenta la Evasión del usuario para el siguiente ataque enemigo.',
    costePP: 4,
    tipo: 'Buff',
    valor: 15, // 15% de aumento de evasión
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
     maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2],
      efectosPorNivel: {
        valor: [15, 18, 22, 26, 30]
      }
    }
};

export const DETERMINACION_NOVATA: Habilidad = {
    id: 'skill-novice-ultimate-determination',
    nombre: 'Determinación de Novato',
    descripcion: 'Restaura el 25% del HP y Maná máximos. El primer paso hacia la grandeza.',
    costePP: 0,
    tipo: 'Ultimate',
    valor: 25,
    objetivo: 'Propio',
    clase: 'novice',
    reutilizacionEnTurnos: 6,
    nivelRequerido: 6,
     maestria: {
      nivel: 1,
      costeMejora: [2, 3, 0, 0],
      efectosPorNivel: {
        valor: [25, 35, 50]
      }
    }
};


export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [ESTUDIAR_MANUAL, GOLPE_CONCENTRADO],
    4: [PRIMEROS_AUXILIOS, PASO_RAPIDO],
};


export const ALL_NOVICE_SKILLS: Habilidad[] = [
    ATAQUE_BASICO,
    ESTUDIAR_MANUAL,
    GOLPE_CONCENTRADO,
    PRIMEROS_AUXILIOS,
    PASO_RAPIDO,
    DETERMINACION_NOVATA,
];

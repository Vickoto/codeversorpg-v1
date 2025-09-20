/**
 * @fileOverview Define las habilidades iniciales para la clase "Novato".
 */

import type { Habilidad } from '@/lib/types';

export const ATAQUE_BASICO: Habilidad = {
    id: 'skill-novice-basic-attack',
    nombre: 'Ataque Básico',
    descripcion: 'Un simple ataque físico. No consume recursos.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'any',
    nivelRequerido: 1,
    valor: 10,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2],
      efectosPorNivel: {
        valor: [10, 12, 14, 16, 18]
      }
    }
};

// --- Habilidades Activas ---

export const GOLPE_CONCENTRADO: Habilidad = {
    id: 'skill-novice-focused-strike',
    nombre: 'Golpe Concentrado',
    descripcion: 'Un ataque físico que requiere concentración, pero inflige más daño.',
    costeEnergia: 15,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 2,
    valor: 25,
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
    costeMana: 10,
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
    valor: 30,
     maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [30, 40, 50, 65, 80]
      }
    }
};

export const DETERMINACION_NOVATA: Habilidad = {
    id: 'skill-novice-ultimate-determination',
    nombre: 'Determinación de Novato',
    descripcion: 'Restaura el 25% del HP y Maná máximos. El primer paso hacia la grandeza.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'novice',
    reutilizacionEnTurnos: 6,
    nivelRequerido: 6,
    valor: 25,
     maestria: {
      nivel: 1,
      costeMejora: [2, 3, 0, 0],
      efectosPorNivel: {
        valor: [25, 35, 50]
      }
    }
};


// --- Habilidades Pasivas ---

export const MENTE_DESPEJADA: Habilidad = {
    id: 'skill-novice-passive-clear-mind',
    nombre: 'Mente Despejada',
    descripcion: 'Regenera una pequeña cantidad de Maná en cada turno.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 2,
    valor: 5, // 5% del maná máximo
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: {
            valor: [5, 7, 10, 13, 17]
        }
    }
};

export const PIEL_GRUESA: Habilidad = {
    id: 'skill-novice-passive-thick-skin',
    nombre: 'Piel Gruesa',
    descripcion: 'Aumenta permanentemente la Defensa Física del personaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
    valor: 10, // +10 de Defensa Física
     maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2],
        efectosPorNivel: {
            valor: [10, 15, 22, 30, 40]
        }
    }
};


// --- Pares de Elección ---
export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [GOLPE_CONCENTRADO, MENTE_DESPEJADA],
    4: [PRIMEROS_AUXILIOS, PIEL_GRUESA],
};


export const ALL_NOVICE_SKILLS: Habilidad[] = [
    ATAQUE_BASICO,
    GOLPE_CONCENTRADO,
    PRIMEROS_AUXILIOS,
    DETERMINACION_NOVATA,
    MENTE_DESPEJADA,
    PIEL_GRUESA,
];

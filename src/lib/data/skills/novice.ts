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
      costeMejora: [1, 1, 2, 2, 3],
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
      costeMejora: [1, 1, 2, 2, 3],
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
      costeMejora: [1, 2, 2, 3, 4],
      efectosPorNivel: {
        valor: [30, 40, 50, 65, 80]
      }
    }
};

export const GOLPE_DEBILITADOR: Habilidad = {
    id: 'skill-novice-weakening-strike',
    nombre: 'Golpe Debilitador',
    descripcion: 'Un golpe que reduce la defensa física del enemigo por un corto tiempo.',
    costeEnergia: 10,
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 6,
    valor: 10, // 10% reduction
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [10, 12, 15, 18, 22] }
    }
};

export const RAFAGA_ARCANA: Habilidad = {
    id: 'skill-novice-arcane-burst',
    nombre: 'Ráfaga Arcana',
    descripcion: 'Libera una pequeña explosión de energía mágica.',
    costeMana: 12,
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 8,
    valor: 20,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [20, 25, 32, 40, 50] }
    }
};

export const GRITO_ESTIMULANTE: Habilidad = {
    id: 'skill-novice-rallying-cry',
    nombre: 'Grito Estimulante',
    descripcion: 'Aumenta tu ataque físico por un corto tiempo.',
    costeEnergia: 15,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 12,
    valor: 10, // 10% increase
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [10, 13, 16, 20, 25] }
    }
};

export const LANZAR_PIEDRA: Habilidad = {
    id: 'skill-novice-throw-rock',
    nombre: 'Lanzar Piedra',
    descripcion: 'Un ataque a distancia simple pero efectivo. Nunca subestimes lo básico.',
    costeEnergia: 5,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 14,
    valor: 15,
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 1, 2, 2],
        efectosPorNivel: { valor: [15, 18, 22, 26, 30] }
    }
};

export const BENDICION_MENOR: Habilidad = {
    id: 'skill-novice-minor-blessing',
    nombre: 'Bendición Menor',
    descripcion: 'Aumenta ligeramente todas las resistencias elementales.',
    costeMana: 20,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 18,
    valor: 5, // 5% all resist
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [5, 7, 9, 12, 15] }
    }
};

export const ATAQUE_FORTIFICADO: Habilidad = {
    id: 'skill-novice-fortified-attack',
    nombre: 'Ataque Fortificado',
    descripcion: 'Un ataque que también aumenta tu defensa por un corto tiempo.',
    costeEnergia: 20,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 20,
    valor: 30,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [30, 35, 42, 50, 60] }
    }
};

export const PURIFICAR: Habilidad = {
    id: 'skill-novice-purify',
    nombre: 'Purificar',
    descripcion: 'Elimina un efecto negativo menor de ti mismo.',
    costeMana: 15,
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 22,
    valor: 1,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 0, 0, 0],
        efectosPorNivel: { valor: [1, 2] }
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
    nivelRequerido: 10,
    valor: 25,
     maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4, 5, 0],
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
        costeMejora: [1, 2, 2, 3, 4],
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
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: {
            valor: [10, 15, 22, 30, 40]
        }
    }
};

export const VOLUNTAD_DE_HIERRO: Habilidad = {
    id: 'skill-novice-passive-iron-will',
    nombre: 'Voluntad de Hierro',
    descripcion: 'Aumenta tu resistencia a estados alterados negativos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 6,
    valor: 10, // 10% resistance
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [10, 15, 20, 25, 30] }
    }
};

export const AFINIDAD_ARCANA: Habilidad = {
    id: 'skill-novice-passive-arcane-affinity',
    nombre: 'Afinidad Arcana',
    descripcion: 'Aumenta tu Ataque Mágico base de forma permanente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 8,
    valor: 5, // +5
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [5, 8, 12, 17, 25] }
    }
};

export const VIGOR_DEL_AVENTURERO: Habilidad = {
    id: 'skill-novice-passive-adventurer-vigor',
    nombre: 'Vigor del Aventurero',
    descripcion: 'Aumenta tu HP máximo de forma permanente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 12,
    valor: 10, // +10% HP
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [10, 12, 15, 18, 22] }
    }
};

export const BUSCADOR_DE_TESOROS: Habilidad = {
    id: 'skill-novice-passive-treasure-hunter',
    nombre: 'Buscador de Tesoros',
    descripcion: 'Aumenta permanentemente tu Suerte.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 14,
    valor: 5, // +5 Luck
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: [5, 7, 10, 13, 17] }
    }
};

export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-novice-passive-second-wind',
    nombre: 'Segundo Aliento',
    descripcion: 'Regenera una pequeña cantidad de Energía en cada turno.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 18,
    valor: 5, // 5% de la energía
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [5, 7, 10, 13, 17] }
    }
};

export const CONOCIMIENTO_ENTORNO: Habilidad = {
    id: 'skill-novice-passive-environmental-knowledge',
    nombre: 'Conocimiento del Entorno',
    descripcion: 'Aumenta permanentemente tu Evasión.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 20,
    valor: 5, // +5 Evasion
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [5, 7, 9, 11, 14] }
    }
};

export const FLUJO_DE_COMBATE: Habilidad = {
    id: 'skill-novice-passive-combat-flow',
    nombre: 'Flujo de Combate',
    descripcion: 'Recuperas una pequeña cantidad de Energía al usar maná, y viceversa.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 22,
    valor: 5, // 5%
    maestria: {
        nivel: 1,
        costeMejora: [3, 4, 5, 0, 0],
        efectosPorNivel: { valor: [5, 8, 12] }
    }
};


// Habilidad de prueba para nivel 21
export const MIRADA_DEL_VETERANO: Habilidad = {
    id: 'skill-novice-veteran-gaze',
    nombre: 'Mirada del Veterano',
    descripcion: 'Aumenta tu precisión de forma permanente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 21,
    valor: 5,
    maestria: {
        nivel: 1,
        costeMejora: [3],
        efectosPorNivel: { valor: [5, 10, 15, 20, 25] }
    }
};

// Pares de Elección
export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [GOLPE_CONCENTRADO, MENTE_DESPEJADA],
    4: [PRIMEROS_AUXILIOS, PIEL_GRUESA],
    6: [GOLPE_DEBILITADOR, VOLUNTAD_DE_HIERRO],
    8: [RAFAGA_ARCANA, AFINIDAD_ARCANA],
    12: [GRITO_ESTIMULANTE, VIGOR_DEL_AVENTURERO],
    14: [LANZAR_PIEDRA, BUSCADOR_DE_TESOROS],
    18: [BENDICION_MENOR, SEGUNDO_ALIENTO],
    20: [ATAQUE_FORTIFICADO, CONOCIMIENTO_ENTORNO],
    22: [PURIFICAR, FLUJO_DE_COMBATE],
    21: [MIRADA_DEL_VETERANO] // Ejemplo de habilidad de nivel superior
};


export const ALL_NOVICE_SKILLS: Habilidad[] = [
    ATAQUE_BASICO,
    GOLPE_CONCENTRADO, PRIMEROS_AUXILIOS, GOLPE_DEBILITADOR, RAFAGA_ARCANA, GRITO_ESTIMULANTE, LANZAR_PIEDRA, BENDICION_MENOR, DETERMINACION_NOVATA,
    MENTE_DESPEJADA, PIEL_GRUESA, VOLUNTAD_DE_HIERRO, AFINIDAD_ARCANA, VIGOR_DEL_AVENTURERO, BUSCADOR_DE_TESOROS, SEGUNDO_ALIENTO,
    MIRADA_DEL_VETERANO, ATAQUE_FORTIFICADO, CONOCIMIENTO_ENTORNO, PURIFICAR, FLUJO_DE_COMBATE
];


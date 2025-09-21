/**
 * @fileOverview Grimorio del Sacerdote (Versión 2.1).
 * Calibrado con escalado de atributos correcto.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const LUZ_SANADORA: Habilidad = {
    id: 'skill-priest-healing-light',
    nombre: 'Luz Sanadora',
    descripcion: 'Una ráfaga de luz que restaura una cantidad moderada de HP a un aliado.',
    tipo: 'Curación',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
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
    escalaCon: [{ atributo: 'defensaMagica', modificador: 1 }],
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
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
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
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.5 }],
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

// --- Elección Nivel 8 ---
export const CIRCULO_DE_SANACION: Habilidad = {
    id: 'skill-priest-circle-of-healing',
    nombre: 'Círculo de Sanación',
    descripcion: 'Emite una onda de energía divina que cura a todos los aliados cercanos.',
    tipo: 'Curación',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    objetivo: 'Todos los Aliados',
    clase: 'priest',
    nivelRequerido: 8,
    costeMana: 50,
    maestria: {
      nivel: 1,
      costeMejora: [3, 4, 4, 5, 6],
      efectosPorNivel: { valor: [50, 60, 75, 90, 110] }
    }
};

export const VOLUNTAD_DE_HIERRO: Habilidad = {
    id: 'skill-priest-passive-iron-will',
    nombre: 'Voluntad de Hierro',
    descripcion: 'Tu fe te hace resistente al control mental y a la magia que altera la voluntad.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 8,
    maestria: {
      nivel: 1,
      costeMejora: [3, 3, 4, 4, 5],
      efectosPorNivel: { valor: [10, 15, 20, 25, 35] } // % de resistencia
    }
};


// --- Ultimate Nivel 10 ---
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

// --- Elección Nivel 12 ---
export const PALABRA_SAGRADA_DOLOR: Habilidad = {
    id: 'skill-priest-holy-word-pain',
    nombre: 'Palabra Sagrada: Dolor',
    descripcion: 'Una palabra de castigo que inflige daño sagrado a un enemigo durante varios turnos.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.8 }],
    objetivo: 'Enemigo',
    clase: 'priest',
    nivelRequerido: 12,
    costeMana: 40,
    maestria: {
      nivel: 1,
      costeMejora: [4, 4, 5, 5, 6],
      efectosPorNivel: { valor: [30, 35, 40, 45, 55] } // Daño por turno
    }
};

export const ESPIRITU_GUARDIAN: Habilidad = {
    id: 'skill-priest-passive-guardian-spirit',
    nombre: 'Espíritu Guardián',
    descripcion: 'Un espíritu benevolente te protege, aumentando tu Vitalidad permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'vitalidad', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 12,
    maestria: {
      nivel: 1,
      costeMejora: [4, 4, 5, 5, 6],
      efectosPorNivel: { valor: [5, 7, 9, 12, 15] }
    }
};

// --- Elección Nivel 15 ---
export const ESCUDO_SAGRADO: Habilidad = {
    id: 'skill-priest-holy-shield',
    nombre: 'Escudo Sagrado',
    descripcion: 'Crea un escudo en un aliado que absorbe una cantidad de daño antes de romperse.',
    tipo: 'Buff',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }, { atributo: 'vitalidad', modificador: 1.0 }],
    objetivo: 'Aliado',
    clase: 'priest',
    nivelRequerido: 15,
    costeMana: 55,
    maestria: {
      nivel: 1,
      costeMejora: [5, 5, 6, 6, 7],
      efectosPorNivel: { valor: [100, 130, 160, 200, 250] } // Cantidad de absorción
    }
};

export const REPRENSION_DIVINA: Habilidad = {
    id: 'skill-priest-passive-divine-rebuke',
    nombre: 'Reprensión Divina',
    descripcion: 'Una porción del daño que recibes es devuelta al atacante como daño sagrado.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 15,
    maestria: {
      nivel: 1,
      costeMejora: [5, 5, 6, 6, 7],
      efectosPorNivel: { valor: [5, 7, 9, 12, 15] } // % de daño devuelto
    }
};

// --- Elección Nivel 18 ---
export const NOVA_SAGRADA: Habilidad = {
    id: 'skill-priest-holy-nova',
    nombre: 'Nova Sagrada',
    descripcion: 'Una explosión de luz que daña a todos los enemigos y cura a todos los aliados cercanos.',
    tipo: 'Daño Mágico', // La parte ofensiva
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.9 }],
    objetivo: 'Todos los Enemigos', // Y cura a 'Todos los Aliados'
    clase: 'priest',
    nivelRequerido: 18,
    costeMana: 80,
    maestria: {
      nivel: 1,
      costeMejora: [6, 7, 8],
      efectosPorNivel: { valor: [80, 100, 125] } // Daño y curación base
    }
};

export const PODER_INCREMENTADO: Habilidad = {
    id: 'skill-priest-passive-empowered-healing',
    nombre: 'Poder Incrementado',
    descripcion: 'Tus hechizos de curación tienen una probabilidad de ser críticos, curando el doble.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 18,
    maestria: {
      nivel: 1,
      costeMejora: [6, 7, 8],
      efectosPorNivel: { valor: [5, 8, 12] } // % de probabilidad
    }
};

// --- Ultimate Nivel 20 ---
export const BENDICION_DEL_AVATAR: Habilidad = {
    id: 'skill-priest-ultimate-avatar-blessing',
    nombre: 'Bendición del Avatar',
    descripcion: 'Invocas poder divino puro, aumentando todas las estadísticas de todos los aliados un 50% por 5 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Aliados',
    clase: 'priest',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 12,
    maestria: {
        nivel: 1,
        costeMejora: [10],
        efectosPorNivel: { valor: ["50%", "75%"] }
    }
};

// --- Elección Nivel 22 ---
export const ORACION_DESESPERADA: Habilidad = {
    id: 'skill-priest-desperate-prayer',
    nombre: 'Oración Desesperada',
    descripcion: 'Una curación masiva e instantánea sobre ti mismo, pero que te deja sin maná.',
    tipo: 'Curación',
    escalaCon: [{ atributo: 'hpMax', modificador: 0.5 }], // Cura un % de la vida máxima
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 22,
    costeMana: 100, // Coste alto que puede vaciar el maná
    maestria: {
      nivel: 1,
      costeMejora: [8],
      efectosPorNivel: { valor: [300, 450] }
    }
};

export const INFUSION_DE_LUZ: Habilidad = {
    id: 'skill-priest-passive-light-infusion',
    nombre: 'Infusión de Luz',
    descripcion: 'Tus hechizos de daño tienen una probabilidad de hacer que tu próxima curación sea instantánea.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'priest',
    nivelRequerido: 22,
    maestria: {
      nivel: 1,
      costeMejora: [8],
      efectosPorNivel: { valor: [15, 25] } // % de probabilidad
    }
};


// --- Estructura de Elección de Habilidades ---
export const PRIEST_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [LUZ_SANADORA, FE_INQUEBRANTABLE],
    3: [CASTIGO_DIVINO, ALMA_CARITATIVA],
    5: [REGENERACION, DISCIPLINA_DIVINA],
    8: [CIRCULO_DE_SANACION, VOLUNTAD_DE_HIERRO],
    12: [PALABRA_SAGRADA_DOLOR, ESPIRITU_GUARDIAN],
    15: [ESCUDO_SAGRADO, REPRENSION_DIVINA],
    18: [NOVA_SAGRADA, PODER_INCREMENTADO],
    22: [ORACION_DESESPERADA, INFUSION_DE_LUZ],
};

// --- Exportación de todas las habilidades ---
export const ALL_PRIEST_SKILLS: Habilidad[] = [
    LUZ_SANADORA, FE_INQUEBRANTABLE,
    CASTIGO_DIVINO, ALMA_CARITATIVA,
    REGENERACION, DISCIPLINA_DIVINA,
    CIRCULO_DE_SANACION, VOLUNTAD_DE_HIERRO,
    RESURRECCION,
    PALABRA_SAGRADA_DOLOR, ESPIRITU_GUARDIAN,
    ESCUDO_SAGRADO, REPRENSION_DIVINA,
    NOVA_SAGRADA, PODER_INCREMENTADO,
    BENDICION_DEL_AVATAR,
    ORACION_DESESPERADA, INFUSION_DE_LUZ,
];

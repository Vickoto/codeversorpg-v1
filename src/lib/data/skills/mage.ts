/**
 * @fileOverview Grimorio del Mago (Versión 3.3).
 * Calibrado con escalado de atributos correcto.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Fundamentales ---

export const CHISPA_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-spark',
    nombre: 'Chispa de Maná',
    descripcion: 'Un proyectil de energía mágica pura. Eficiente y directo.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 1,
    costeMana: 10,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2, 3],
      efectosPorNivel: { valor: [25, 30, 35, 40, 45] }
    }
};

export const MENTE_ARCANISTA: Habilidad = {
    id: 'skill-mage-passive-arcanist-mind',
    nombre: 'Mente de Arcanista',
    descripcion: 'Tu estudio de las artes arcanas expande tu mente. Aumenta tu Inteligencia permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
    costeMana: 0,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 3 ---

export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Lanza una esfera de fuego que inflige un gran daño instantáneo.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 3,
    costeMana: 25,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [50, 60, 70, 80, 95] }
    }
};

export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un proyectil helado que inflige daño y puede ralentizar al enemigo.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 3,
    costeMana: 20,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [35, 40, 45, 50, 55] }
    }
};

// --- Elección Nivel 5 ---

export const BARRERA_DE_CRISTAL: Habilidad = {
    id: 'skill-mage-crystal-barrier',
    nombre: 'Barrera de Cristal',
    descripcion: 'Crea una barrera arcana que aumenta la Defensa Mágica por 3 turnos.',
    tipo: 'Buff',
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.5 }],
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 5,
    costeMana: 30,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 5],
      efectosPorNivel: { valor: [20, 25, 30, 35, 45] } // % de aumento
    }
};

export const RUNA_DE_PODER: Habilidad = {
    id: 'skill-mage-rune-of-power',
    nombre: 'Runa de Poder',
    descripcion: 'Inscribe una runa en el suelo que aumenta tu Ataque Mágico por 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 5,
    costeMana: 30,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 5],
      efectosPorNivel: { valor: [15, 20, 25, 30, 40] } // % de aumento
    }
};


// --- Elección Nivel 8 ---
export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-chain-lightning',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un relámpago que salta entre todos los enemigos y puede reducir su Defensa Mágica.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 8,
    costeMana: 40,
    maestria: {
      nivel: 1,
      costeMejora: [3, 3, 4, 4, 5],
      efectosPorNivel: { valor: [60, 70, 80, 90, 105] }
    }
};

export const CONOCIMIENTO_ANTIGUO: Habilidad = {
    id: 'skill-mage-passive-ancient-knowledge',
    nombre: 'Conocimiento Antiguo',
    descripcion: 'Tu entendimiento del flujo de la magia te permite usarla con mayor eficiencia. Aumenta tu Maná máximo permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'manaMax', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 8,
    costeMana: 0,
    maestria: {
      nivel: 1,
      costeMejora: [3, 3, 4, 4, 5],
      efectosPorNivel: { valor: [50, 75, 100, 130, 160] }
    }
};


// --- Ultimate Nivel 10 ---
export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-ultimate-meteor-shower',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una devastadora lluvia de meteoritos que golpea a todos los enemigos en el campo de batalla.',
    tipo: 'Ultimate',
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.5 }],
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    costeMana: 0,
    reutilizacionEnTurnos: 7,
    maestria: {
      nivel: 1,
      costeMejora: [5, 7],
      efectosPorNivel: { 
        valor: [120, 150, 200],
      }
    }
};

// --- Elección Nivel 12 ---
export const METEORO_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fire-meteor',
    nombre: 'Meteoro de Fuego',
    descripcion: 'Un trozo de roca ígnea que inflige daño masivo de Fuego a un solo objetivo.',
    tipo: 'Daño Mágico',
    evolucionDe: 'Bola de Fuego',
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.0 }],
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 12,
    costeMana: 60,
    maestria: {
      nivel: 1,
      costeMejora: [4, 4, 5, 5, 6],
      efectosPorNivel: { valor: [150, 175, 200, 230, 260] }
    }
};

export const VENTISCA: Habilidad = {
    id: 'skill-mage-blizzard',
    nombre: 'Ventisca',
    descripcion: 'Crea una tormenta de hielo que inflige daño a todos los enemigos y puede congelarlos.',
    tipo: 'Daño Mágico',
    evolucionDe: 'Rayo de Escarcha',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.4 }],
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 12,
    costeMana: 70,
    maestria: {
      nivel: 1,
      costeMejora: [4, 4, 5, 5, 6],
      efectosPorNivel: { valor: [80, 95, 110, 125, 140] }
    }
};


// --- Elección Nivel 15 ---
export const TELEPORTACION: Habilidad = {
    id: 'skill-mage-teleport',
    nombre: 'Teleportación',
    descripcion: 'Te mueves instantáneamente, aumentando tu Evasión drásticamente para el próximo ataque.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 15,
    costeMana: 40,
    maestria: {
      nivel: 1,
      costeMejora: [4, 5, 6],
      efectosPorNivel: { valor: [50, 75, 100] } // % de aumento de evasión
    }
};

export const PRISION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-prison',
    nombre: 'Prisión Arcana',
    descripcion: 'Atrapa a un enemigo en una jaula de energía, impidiendo que actúe por 1 turno.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 15,
    costeMana: 50,
    maestria: {
      nivel: 1,
      costeMejora: [5, 7],
      efectosPorNivel: { valor: ["1 turno", "1 turno", "2 turnos"] }
    }
};

// --- Elección Nivel 18 ---
export const INTELECTO_SUPERIOR: Habilidad = {
    id: 'skill-mage-passive-archmage-intellect',
    nombre: 'Intelecto Superior',
    descripcion: 'Tu maestría arcana es casi absoluta. Aumenta tu Inteligencia permanentemente en un porcentaje.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'inteligencia', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 18,
    costeMana: 0,
    maestria: {
      nivel: 1,
      costeMejora: [5, 6, 7],
      efectosPorNivel: { valor: [5, 7, 10] } // % de aumento
    }
};

export const TORMENTA_DE_COMETAS: Habilidad = {
    id: 'skill-mage-comet-storm',
    nombre: 'Tormenta de Cometas',
    descripcion: 'Invoca pequeños cometas helados que golpean aleatoriamente a los enemigos de 2 a 5 veces.',
    tipo: 'Daño Mágico',
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.7 }],
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 18,
    costeMana: 80,
    maestria: {
      nivel: 1,
      costeMejora: [5, 6, 7],
      efectosPorNivel: { valor: [40, 45, 55] } // Daño por cometa
    }
};


// --- Ultimate Nivel 20 ---
export const SINGULARIDAD_NEGRA: Habilidad = {
    id: 'skill-mage-ultimate-black-hole',
    nombre: 'Singularidad Negra',
    descripcion: 'Crea un agujero negro que inflige un daño masivo a todos los enemigos y los aturde por 1 turno.',
    tipo: 'Ultimate',
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.0 }],
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 20,
    costeMana: 0,
    reutilizacionEnTurnos: 10,
    maestria: {
      nivel: 1,
      costeMejora: [10],
      efectosPorNivel: { 
        valor: [250, 350],
      }
    }
};


// --- Estructura de Elección de Habilidades ---
export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_MANA, MENTE_ARCANISTA],
    3: [BOLA_DE_FUEGO, RAYO_DE_ESCARCHA],
    5: [BARRERA_DE_CRISTAL, RUNA_DE_PODER],
    8: [DESCARGA_ELECTRICA, CONOCIMIENTO_ANTIGUO],
    12: [METEORO_DE_FUEGO, VENTISCA],
    15: [TELEPORTACION, PRISION_ARCANA],
    18: [INTELECTO_SUPERIOR, TORMENTA_DE_COMETAS]
};

// --- Exportación de todas las habilidades ---
export const ALL_MAGE_SKILLS: Habilidad[] = [
    CHISPA_DE_MANA,
    MENTE_ARCANISTA,
    BOLA_DE_FUEGO,
    RAYO_DE_ESCARCHA,
    BARRERA_DE_CRISTAL,
    RUNA_DE_PODER,
    DESCARGA_ELECTRICA,
    CONOCIMIENTO_ANTIGUO,
    LLUVIA_DE_METEOROS,
    METEORO_DE_FUEGO,
    VENTISCA,
    TELEPORTACION,
    PRISION_ARCANA,
    INTELECTO_SUPERIOR,
    TORMENTA_DE_COMETAS,
    SINGULARIDAD_NEGRA,
];

/**
 * @fileOverview Grimorio del Mago (Versión 2.0).
 * Contiene el conjunto de habilidades completo para la progresión de prueba hasta nivel 22.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Fundamentales ---

export const CHISPA_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-spark',
    nombre: 'Chispa de Maná',
    descripcion: 'Un proyectil de energía mágica pura. Eficiente y directo.',
    tipo: 'Daño Mágico',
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
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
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
    descripcion: 'Un relámpago que golpea al objetivo y puede reducir su Defensa Mágica.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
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
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 8,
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
    descripcion: 'Invoca una devastadora lluvia de meteoritos que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 7,
    maestria: {
      nivel: 1,
      costeMejora: [5, 7],
      efectosPorNivel: { 
        valor: [120, 150, 200],
      }
    }
};

// --- Estructura de Elección de Habilidades ---
export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_MANA, MENTE_ARCANISTA],
    3: [BOLA_DE_FUEGO, RAYO_DE_ESCARCHA],
    5: [BARRERA_DE_CRISTAL, RUNA_DE_PODER],
    8: [DESCARGA_ELECTRICA, CONOCIMIENTO_ANTIGUO],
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
];

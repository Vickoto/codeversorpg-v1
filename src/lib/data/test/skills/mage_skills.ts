/**
 * @fileOverview Define las habilidades de PRUEBA para la clase "Mago".
 * Este archivo existe solo para el entorno de simulación.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Activas ---

export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Lanza una esfera de fuego que inflige daño mágico directo.',
    costeMana: 15,
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 2,
    valor: 45,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [45, 55, 68, 82, 100]
      }
    }
};

export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un rayo de hielo que inflige daño y puede ralentizar al enemigo.',
    costeMana: 12,
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 2,
    valor: 30,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [30, 38, 47, 58, 70]
      }
    }
};

export const NOVA_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frost-nova',
    nombre: 'Nova de Escarcha',
    descripcion: 'Una explosión de hielo que daña y congela a todos los enemigos cercanos.',
    costeMana: 30,
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 8,
    valor: 50,
     maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4, 5],
      efectosPorNivel: {
        valor: [50, 60, 75, 90, 110]
      }
    }
};


// --- Habilidades Pasivas ---

export const ENFOQUE_ARCANO: Habilidad = {
    id: 'skill-mage-passive-arcane-focus',
    nombre: 'Enfoque Arcano',
    descripcion: 'Aumenta el Ataque Mágico base de forma permanente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 4,
    valor: 8,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [8, 12, 18, 25, 35]
      }
    }
};

export const BARRERA_DE_HIELO_PASIVA: Habilidad = {
    id: 'skill-mage-passive-ice-barrier',
    nombre: 'Barrera de Hielo Pasiva',
    descripcion: 'Al recibir daño, tienes una probabilidad de ganar un escudo que absorbe daño.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 6,
    valor: 10, // 10% de probabilidad
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: { valor: [10, 13, 16, 20, 25] }
    }
};


// --- Habilidad Ultimate ---

export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-ultimate-meteor-shower',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una lluvia de meteoritos que inflige daño de fuego masivo a todos los enemigos.',
    tipo: 'Ultimate',
    reutilizacionEnTurnos: 6,
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    valor: 180,
    maestria: {
      nivel: 1,
      costeMejora: [3, 4, 0, 0],
      efectosPorNivel: {
        valor: [180, 220, 270]
      }
    }
};


// --- Pares de Elección ---
export const MAGE_TEST_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [BOLA_DE_FUEGO, RAYO_DE_ESCARCHA],
    4: [ENFOQUE_ARCANO],
    6: [BARRERA_DE_HIELO_PASIVA],
    8: [NOVA_DE_ESCARCHA]
};

export const ALL_MAGE_TEST_SKILLS: Habilidad[] = [
    BOLA_DE_FUEGO,
    RAYO_DE_ESCARCHA,
    ENFOQUE_ARCANO,
    BARRERA_DE_HIELO_PASIVA,
    NOVA_DE_ESCARCHA,
    LLUVIA_DE_METEOROS,
];

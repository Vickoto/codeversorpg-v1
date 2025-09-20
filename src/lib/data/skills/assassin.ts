/**
 * @fileOverview Define las habilidades para la clase "Asesino".
 */

import type { Habilidad } from '@/lib/types';

// --- ÁRBOL DE AGILIDAD ---

export const ATAQUE_FURTIVO: Habilidad = {
    id: 'skill-assassin-stealth-attack',
    nombre: 'Ataque Furtivo',
    descripcion: 'Un ataque sorpresa que inflige daño masivo si se usa en el primer turno de combate.',
    costeEnergia: 25,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [2,2,3,3,4],
      efectosPorNivel: { valor: [50, 60, 70, 85, 100] }
    }
};

export const MAESTRIA_EN_SIGILO: Habilidad = {
    id: 'skill-assassin-passive-stealth-mastery',
    nombre: 'Maestría en Sigilo',
    descripcion: 'Tus movimientos son más silenciosos y efectivos. Aumenta tu Agilidad permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1,2,2,3,3],
      efectosPorNivel: { valor: [2,3,4,5,6] }
    }
};


export const DAGA_VELOZ: Habilidad = {
    id: 'skill-assassin-swift-dagger',
    nombre: 'Daga Veloz',
    descripcion: 'Un ataque de bajo daño pero con muy alta prioridad de turno.',
    costeEnergia: 10,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2,2,3,3,4],
      efectosPorNivel: { valor: [18, 22, 26, 30, 35] }
    }
};

// --- ÁRBOL DE VENENOS ---

export const CUCHILLO_ENVENENADO: Habilidad = {
    id: 'skill-assassin-poison-knife',
    nombre: 'Cuchillo Envenenado',
    descripcion: 'Aplica un veneno de larga duración que inflige daño por turno.',
    costeEnergia: 15,
    tipo: 'Daño Físico', // El ataque inicial es físico
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [2,3,3,4,4],
      efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

export const BOMBA_DE_HUMO: Habilidad = {
    id: 'skill-assassin-smoke-bomb',
    nombre: 'Bomba de Humo',
    descripcion: 'Lanza una bomba que reduce la precisión de todos los enemigos.',
    costeEnergia: 20,
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'assassin',
    nivelRequerido: 8,
     maestria: {
      nivel: 1,
      costeMejora: [3,3,4,4,5],
      efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

// --- HABILIDAD ULTIMATE ---

export const GOLPE_MORTAL: Habilidad = {
    id: 'skill-assassin-ultimate-execute',
    nombre: 'Golpe Mortal',
    descripcion: 'Inflige un daño masivo si la vida del enemigo está por debajo del 20%.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'assassin',
    reutilizacionEnTurnos: 4,
    nivelRequerido: 10,
    maestria: {
        nivel: 1,
        costeMejora: [5, 7],
        efectosPorNivel: { valor: ["20%", "30%", "40%"] }
    }
};

export const ASSASSIN_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [ATAQUE_FURTIVO, MAESTRIA_EN_SIGILO],
    3: [DAGA_VELOZ], // Placeholder, to be expanded
    5: [CUCHILLO_ENVENENADO], // Placeholder
    8: [BOMBA_DE_HUMO], // Placeholder
};


export const ALL_ASSASSIN_SKILLS = [
    ATAQUE_FURTIVO,
    MAESTRIA_EN_SIGILO,
    DAGA_VELOZ,
    CUCHILLO_ENVENENADO,
    BOMBA_DE_HUMO,
    GOLPE_MORTAL,
];

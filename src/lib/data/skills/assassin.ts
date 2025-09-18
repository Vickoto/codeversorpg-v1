/**
 * @fileOverview Define las habilidades para la clase "Asesino".
 */

import type { Habilidad } from '@/lib/types';

// --- ÁRBOL DE AGILIDAD ---

export const ATAQUE_FURTIVO: Habilidad = {
    id: 'skill-assassin-stealth-attack',
    nombre: 'Ataque Furtivo',
    descripcion: 'Un ataque sorpresa que inflige daño masivo si se usa en el primer turno de combate.',
    costePP: 12,
    tipo: 'Daño Físico',
    valor: 50, // Alto daño base, con lógica de duplicado en el primer turno.
    objetivo: 'Enemigo',
    clase: 'assassin',
};

export const DAGA_VELOZ: Habilidad = {
    id: 'skill-assassin-swift-dagger',
    nombre: 'Daga Veloz',
    descripcion: 'Un ataque de bajo daño pero con muy alta prioridad de turno.',
    costePP: 4,
    tipo: 'Daño Físico',
    valor: 18,
    objetivo: 'Enemigo',
    clase: 'assassin',
};

// --- ÁRBOL DE VENENOS ---

export const CUCHILLO_ENVENENADO: Habilidad = {
    id: 'skill-assassin-poison-knife',
    nombre: 'Cuchillo Envenenado',
    descripcion: 'Aplica un veneno de larga duración que inflige daño por turno.',
    costePP: 8,
    tipo: 'Daño Físico', // El ataque inicial es físico
    valor: 15, // Daño del golpe inicial
    objetivo: 'Enemigo',
    clase: 'assassin',
};

export const BOMBA_DE_HUMO: Habilidad = {
    id: 'skill-assassin-smoke-bomb',
    nombre: 'Bomba de Humo',
    descripcion: 'Lanza una bomba que reduce la precisión de todos los enemigos.',
    costePP: 10,
    tipo: 'Debuff',
    valor: 20, // 20% de reducción de precisión
    objetivo: 'Todos los Enemigos',
    clase: 'assassin',
};

// --- HABILIDAD ULTIMATE ---

export const GOLPE_MORTAL: Habilidad = {
    id: 'skill-assassin-execute',
    nombre: 'Golpe Mortal',
    descripcion: 'Inflige un daño masivo si la vida del enemigo está por debajo del 20%.',
    costePP: 0,
    tipo: 'Ultimate',
    valor: 150, // Daño masivo base
    objetivo: 'Enemigo',
    clase: 'assassin',
    reutilizacionEnTurnos: 4,
};


// --- PARES DE ELECCIÓN ---

export const ASSASSIN_SKILL_CHOICE_1: Habilidad[] = [ATAQUE_FURTIVO, CUCHILLO_ENVENENADO];
export const ASSASSIN_SKILL_CHOICE_2: Habilidad[] = [DAGA_VELOZ, BOMBA_DE_HUMO];

export const ALL_ASSASSIN_SKILLS = [
    ATAQUE_FURTIVO,
    DAGA_VELOZ,
    CUCHILLO_ENVENENADO,
    BOMBA_DE_HUMO,
    GOLPE_MORTAL,
];

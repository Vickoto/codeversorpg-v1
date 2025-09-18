/**
 * @fileOverview Define las habilidades para la clase "Sacerdote".
 */

import type { Habilidad } from '@/lib/types';

// --- ÁRBOL DE SANACIÓN ---

export const LUZ_SANADORA: Habilidad = {
    id: 'skill-priest-healing-light',
    nombre: 'Luz Sanadora',
    descripcion: 'Una ráfaga de luz que restaura una cantidad moderada de HP a un aliado.',
    costePP: 10,
    tipo: 'Curación',
    valor: 50, // Cura 50 HP
    objetivo: 'Aliado',
    clase: 'priest',
};

export const REGENERACION: Habilidad = {
    id: 'skill-priest-regeneration',
    nombre: 'Regeneración',
    descripcion: 'Bendice a un aliado, restaurando una pequeña cantidad de HP durante 3 turnos.',
    costePP: 12,
    tipo: 'Curación',
    valor: 15, // Cura 15 HP por turno
    objetivo: 'Aliado',
    clase: 'priest',
};

// --- ÁRBOL DE CASTIGO ---

export const CASTIGO_DIVINO: Habilidad = {
    id: 'skill-priest-smite',
    nombre: 'Castigo Divino',
    descripcion: 'Golpea a un enemigo con energía sagrada, infligiendo daño mágico.',
    costePP: 8,
    tipo: 'Daño Mágico',
    valor: 30, // 30 de daño base
    objetivo: 'Enemigo',
    clase: 'priest',
};

export const PALABRA_DE_DOLOR: Habilidad = {
    id: 'skill-priest-shadow-word-pain',
    nombre: 'Palabra de Dolor',
    descripcion: 'Una palabra oscura que inflige daño mágico a un enemigo durante 3 turnos.',
    costePP: 10,
    tipo: 'Daño Mágico',
    valor: 12, // 12 de daño por turno
    objetivo: 'Enemigo',
    clase: 'priest',
};

// --- HABILIDAD ULTIMATE ---

export const RESURRECCION: Habilidad = {
    id: 'skill-priest-resurrection',
    nombre: 'Resurrección',
    descripcion: 'Un milagro divino que devuelve a un aliado caído a la vida con un 25% de su HP.',
    costePP: 0,
    tipo: 'Ultimate',
    valor: 25, // % de vida restaurada
    objetivo: 'Aliado',
    clase: 'priest',
    reutilizacionEnTurnos: 8, // Cooldown alto
};


// --- PARES DE ELECCIÓN ---

export const PRIEST_SKILL_CHOICE_1: Habilidad[] = [LUZ_SANADORA, REGENERACION];
export const PRIEST_SKILL_CHOICE_2: Habilidad[] = [CASTIGO_DIVINO, PALABRA_DE_DOLOR];


export const ALL_PRIEST_SKILLS = [
    LUZ_SANADORA,
    REGENERACION,
    CASTIGO_DIVINO,
    PALABRA_DE_DOLOR,
    RESURRECCION,
];

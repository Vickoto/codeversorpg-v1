/**
 * @fileOverview Define las habilidades para la clase "Guerrero".
 * Se sigue el principio de atomización, definiendo cada habilidad como una constante.
 */

import type { Habilidad } from '@/lib/types';

// --- ÁRBOL DE DAÑO ---

export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-strike',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque físico potente que consume una cantidad moderada de energía.',
    costePP: 5,
    tipo: 'Daño Físico',
    valor: 40, // 40 de daño base
    objetivo: 'Enemigo',
    clase: 'warrior',
};

export const GRITO_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-cry',
    nombre: 'Grito de Guerra',
    descripcion: 'Aumenta la Fuerza del Guerrero en un 15% durante 3 turnos.',
    costePP: 8,
    tipo: 'Buff',
    valor: 15, // 15% de aumento
    objetivo: 'Propio',
    clase: 'warrior',
};


// --- ÁRBOL DE DEFENSA ---

export const PROVOCAR: Habilidad = {
    id: 'skill-warrior-taunt',
    nombre: 'Provocar',
    descripcion: 'Obliga a un enemigo a atacar al Guerrero durante 2 turnos.',
    costePP: 6,
    tipo: 'Debuff',
    valor: 2, // 2 turnos de efecto
    objetivo: 'Enemigo',
    clase: 'warrior',
};

export const ESCUDO_DE_ACERO: Habilidad = {
    id: 'skill-warrior-steel-shield',
    nombre: 'Escudo de Acero',
    descripcion: 'Reduce el próximo daño físico recibido en un 50%.',
    costePP: 7,
    tipo: 'Buff',
    valor: 50, // 50% de reducción
    objetivo: 'Propio',
    clase: 'warrior',
};


export const ALL_WARRIOR_SKILLS = [
    CORTE_PODEROSO,
    GRITO_DE_GUERRA,
    PROVOCAR,
    ESCUDO_DE_ACERO,
];

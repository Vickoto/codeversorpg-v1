/**
 * @fileOverview Define las habilidades iniciales para la clase "Novato".
 * Se sigue el principio de atomización, definiendo cada habilidad como una constante.
 */

import type { Habilidad } from '@/lib/types';

export const ESTUDIAR_MANUAL: Habilidad = {
    id: 'skill-novice-study',
    nombre: 'Estudiar Manual',
    descripcion: 'Aumenta temporalmente la Inteligencia del usuario en un 10%.',
    costePP: 5,
    tipo: 'Buff',
    valor: 10, // 10% de aumento
    objetivo: 'Propio',
    clase: 'novice',
};

export const PRIMEROS_AUXILIOS: Habilidad = {
    id: 'skill-novice-first-aid',
    nombre: 'Primeros Auxilios',
    descripcion: 'Restaura una pequeña cantidad de HP.',
    costePP: 8,
    tipo: 'Curación',
    valor: 25, // Cura 25 HP
    objetivo: 'Propio',
    clase: 'novice',
};

export const GOLPE_DESENFOCADO: Habilidad = {
    id: 'skill-novice-unfocused-strike',
    nombre: 'Golpe Desenfocado',
    descripcion: 'Un ataque físico simple con poco poder pero sin requerir gran concentración.',
    costePP: 3,
    tipo: 'Daño Físico',
    valor: 15, // 15 de daño base
    objetivo: 'Enemigo',
    clase: 'novice',
};

export const PASO_RAPIDO: Habilidad = {
    id: 'skill-novice-quick-step',
    nombre: 'Paso Rápido',
    descripcion: 'Aumenta la Evasión del usuario para el siguiente ataque enemigo.',
    costePP: 5,
    tipo: 'Buff',
    valor: 20, // 20% de aumento de evasión
    objetivo: 'Propio',
    clase: 'novice',
};

export const ALL_NOVICE_SKILLS = [
    ESTUDIAR_MANUAL,
    PRIMEROS_AUXILIOS,
    GOLPE_DESENFOCADO,
    PASO_RAPIDO,
];

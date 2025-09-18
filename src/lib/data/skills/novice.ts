/**
 * @fileOverview Define las habilidades iniciales para la clase "Novato".
 * Se sigue el principio de atomización, definiendo cada habilidad como una constante
 * y agrupándolas en pares de elección estratégica.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Individuales ---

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

// --- Pares de Elección Estratégica ---

/**
 * Primera elección de habilidad para el Novato: Mente vs. Músculo.
 */
export const NOVICE_SKILL_CHOICE_1: Habilidad[] = [
    ESTUDIAR_MANUAL,
    GOLPE_DESENFOCADO,
];

/**
 * Segunda elección de habilidad para el Novato: Prevención vs. Reacción.
 */
export const NOVICE_SKILL_CHOICE_2: Habilidad[] = [
    PRIMEROS_AUXILIOS,
    PASO_RAPIDO,
];

// --- Colección Completa (para referencia) ---

export const ALL_NOVICE_SKILLS = [
    ESTUDIAR_MANUAL,
    GOLPE_DESENFOCADO,
    PRIMEROS_AUXILIOS,
    PASO_RAPIDO,
];

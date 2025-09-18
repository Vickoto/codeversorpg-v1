/**
 * @fileOverview Define las habilidades para la clase "Guardabosques".
 */

import type { Habilidad } from '@/lib/types';

// --- ÁRBOL DE PUNTERÍA ---

export const DISPARO_PRECISO: Habilidad = {
    id: 'skill-ranger-precise-shot',
    nombre: 'Disparo Preciso',
    descripcion: 'Un disparo de alta potencia con una mayor probabilidad de golpe crítico.',
    costePP: 10,
    tipo: 'Daño Físico',
    valor: 45, // Alto daño base
    objetivo: 'Enemigo',
    clase: 'ranger',
};

export const TIRO_TRIPLE: Habilidad = {
    id: 'skill-ranger-triple-shot',
    nombre: 'Tiro Triple',
    descripcion: 'Lanza 3 flechas rápidas, cada una con un 50% del daño normal.',
    costePP: 14,
    tipo: 'Daño Físico',
    valor: 50, // El 50% se aplicará 3 veces
    objetivo: 'Enemigo',
    clase: 'ranger',
};


// --- ÁRBOL DE SUPERVIVENCIA ---

export const TRAMPA_DE_OSOS: Habilidad = {
    id: 'skill-ranger-bear-trap',
    nombre: 'Trampa de Osos',
    descripcion: 'Coloca una trampa. Si un enemigo ataca físicamente, queda aturdido por 1 turno y recibe daño.',
    costePP: 8,
    tipo: 'Debuff', // Aunque hace daño, su principal función es el control
    valor: 20, // Daño de la trampa
    objetivo: 'Enemigo', // El efecto se aplica al enemigo que la activa
    clase: 'ranger',
};

export const OJO_DE_HALCON: Habilidad = {
    id: 'skill-ranger-hawks-eye',
    nombre: 'Ojo de Halcón',
    descripcion: 'Aumenta la Destreza y la probabilidad de crítico de todo el grupo durante 3 turnos.',
    costePP: 12,
    tipo: 'Buff',
    valor: 15, // 15% de aumento
    objetivo: 'Todos los Aliados',
    clase: 'ranger',
};

// --- HABILIDAD ULTIMATE ---

export const LLUVIA_DE_FLECHAS: Habilidad = {
    id: 'skill-ranger-arrow-rain',
    nombre: 'Lluvia de Flechas',
    descripcion: 'Una andanada de flechas que golpea a todos los enemigos en el campo de batalla.',
    costePP: 0,
    tipo: 'Ultimate',
    valor: 90, // Daño base a cada enemigo
    objetivo: 'Todos los Enemigos',
    clase: 'ranger',
    reutilizacionEnTurnos: 5,
};


// --- PARES DE ELECCIÓN ---

export const RANGER_SKILL_CHOICE_1: Habilidad[] = [DISPARO_PRECISO, TIRO_TRIPLE];
export const RANGER_SKILL_CHOICE_2: Habilidad[] = [TRAMPA_DE_OSOS, OJO_DE_HALCON];


export const ALL_RANGER_SKILLS = [
    DISPARO_PRECISO,
    TIRO_TRIPLE,
    TRAMPA_DE_OSOS,
    OJO_DE_HALCON,
    LLUVIA_DE_FLECHAS,
];

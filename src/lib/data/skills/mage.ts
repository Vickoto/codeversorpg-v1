/**
 * @fileOverview Define las habilidades para la clase "Mago".
 */

import type { Habilidad } from '@/lib/types';

// --- HABILIDADES ELEMENTALES ---

export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Un orbe de fuego que inflige alto daño instantáneo. Consume más maná.',
    costePP: 15,
    tipo: 'Daño Mágico',
    valor: 45, // Alto daño base
    objetivo: 'Enemigo',
    clase: 'mage',
};

export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un proyectil de hielo que inflige daño y puede ralentizar al enemigo.',
    costePP: 8,
    tipo: 'Daño Mágico',
    valor: 20, // Daño moderado
    objetivo: 'Enemigo',
    clase: 'mage',
};

export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-lightning-bolt',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un rápido rayo que inflige daño bajo pero puede paralizar al objetivo.',
    costePP: 5,
    tipo: 'Daño Mágico',
    valor: 15, // Daño bajo
    objetivo: 'Enemigo',
    clase: 'mage',
};

export const MURO_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-wall',
    nombre: 'Muro de Hielo',
    descripcion: 'Aumenta la defensa física y mágica de todo el grupo durante 2 turnos.',
    costePP: 12,
    tipo: 'Buff',
    valor: 20, // 20% de aumento
    objetivo: 'Aliado', // Afecta a todo el grupo, se manejaría en la lógica de combate
    clase: 'mage',
};

// --- HABILIDAD ULTIMATE ---

export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-meteor-shower',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una devastadora lluvia de meteoritos que golpea a todos los enemigos.',
    costePP: 0, // No cuesta PP
    tipo: 'Ultimate',
    valor: 120, // Daño masivo
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    reutilizacionEnTurnos: 5,
};

// --- PARES DE ELECCIÓN ---

export const MAGE_SKILL_CHOICE_1: Habilidad[] = [BOLA_DE_FUEGO, RAYO_DE_ESCARCHA];
export const MAGE_SKILL_CHOICE_2: Habilidad[] = [DESCARGA_ELECTRICA, MURO_DE_HIELO];


export const ALL_MAGE_SKILLS = [
    BOLA_DE_FUEGO,
    RAYO_DE_ESCARCHA,
    DESCARGA_ELECTRICA,
    MURO_DE_HIELO,
    LLUVIA_DE_METEOROS,
];

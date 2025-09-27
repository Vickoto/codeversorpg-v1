/**
 * @fileOverview Grimorio de Habilidades del Novato (Refundado v3.0).
 * Reconstruyendo el arsenal del Novato desde cero, siguiendo la Ley de la Acción Pura.
 * Solo habilidades activas. Sin pasivas, sin ultimates.
 */

import type { Habilidad } from '@/lib/types';

// --- HABILIDADES DEL NUEVO NOVATO ---

// 1. Chispa de Fuego (Mago - Daño Mágico/DoT)
export const CHISPA_DE_FUEGO: Habilidad = {
    id: 'skill-novice-spark',
    nombre: 'Chispa de Fuego',
    descripcion: 'Una pequeña brasa de código que inflige daño de fuego y puede causar Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 1,
    costeMana: 0, // Coste Cero por Ley del Potencial Infinito
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.8 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.7, duracion: 2 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [15, 20, 26, 33, 40] } }
};


// --- LISTA COMPLETA Y ELECCIONES ---
export const ALL_NOVICE_SKILLS: Habilidad[] = [
    CHISPA_DE_FUEGO,
];

export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_FUEGO],
};

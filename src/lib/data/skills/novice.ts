/**
 * @fileOverview Grimorio del Novato (Versión 2.0).
 * Forjado bajo la directiva del Arquitecto para ser coherente, lógico y seguir
 * las reglas fundamentales del Codeverso.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Activas ---

export const PRIMEROS_PASOS: Habilidad = {
    id: 'skill-novice-first-steps',
    nombre: 'Primeros Pasos',
    descripcion: 'Un ataque físico simple pero fiable. El comienzo de todo viaje.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 1,
    valor: 15,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2, 3],
      efectosPorNivel: { valor: [15, 18, 22, 26, 30] }
    }
};

export const VENDAJE_RAPIDO: Habilidad = {
    id: 'skill-novice-quick-bandage',
    nombre: 'Vendaje Rápido',
    descripcion: 'Usa conocimientos básicos de primeros auxilios para restaurar una pequeña cantidad de HP.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 2,
    valor: 25,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [25, 35, 45, 60, 75] }
    }
};

export const CONCENTRACION_DE_APRENDIZ: Habilidad = {
    id: 'skill-novice-focus',
    nombre: 'Concentración de Aprendiz',
    descripcion: 'Te concentras en tu técnica, aumentando tu Destreza durante 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 4,
    valor: 10, // 10% de aumento
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: { valor: [10, 12, 15, 18, 22] }
    }
};

export const OBSERVAR_AL_ENEMIGO: Habilidad = {
    id: 'skill-novice-observe',
    nombre: 'Observar al Enemigo',
    descripcion: 'Estudias los movimientos de tu oponente, encontrando un punto débil y reduciendo su Defensa Física durante 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'novice',
    nivelRequerido: 4,
    valor: 15, // 15% de reducción
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: { valor: [15, 18, 22, 26, 30] }
    }
};

// --- Habilidad Pasiva ---

export const ESQUIVA_INSTINTIVA: Habilidad = {
    id: 'skill-novice-passive-dodge',
    nombre: 'Esquiva Instintiva',
    descripcion: 'Tu instinto de supervivencia se agudiza, aumentando permanentemente tu Agilidad.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'novice',
    nivelRequerido: 8,
    valor: 2, // +2 de Agilidad base
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4, 5],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Habilidad Ultimate ---
export const GOLPE_DE_SUERTE: Habilidad = {
    id: 'skill-novice-ultimate-lucky-strike',
    nombre: 'Golpe de Suerte',
    descripcion: 'Reúnes toda tu concentración y suerte en un único ataque que garantiza un golpe crítico.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'novice',
    reutilizacionEnTurnos: 6,
    nivelRequerido: 10,
    valor: 100, // No aplica directamente, la lógica de crítico se encarga
    maestria: {
      nivel: 1,
      costeMejora: [3, 5],
      efectosPorNivel: { 
        // Reduce el cooldown en lugar de aumentar el daño
        valor: ["6 turnos", "5 turnos", "4 turnos"]
      }
    }
};


// --- Estructura de Elección de Habilidades ---
export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [PRIMEROS_PASOS], // Se aprende automáticamente
    2: [VENDAJE_RAPIDO], // Se aprende automáticamente
    4: [CONCENTRACION_DE_APRENDIZ, OBSERVAR_AL_ENEMIGO],
    8: [ESQUIVA_INSTINTIVA], // Pasiva automática
};


// --- Exportación de todas las habilidades ---
export const ALL_NOVICE_SKILLS: Habilidad[] = [
    PRIMEROS_PASOS,
    VENDAJE_RAPIDO,
    CONCENTRACION_DE_APRENDIZ,
    OBSERVAR_AL_ENEMIGO,
    ESQUIVA_INSTINTIVA,
    GOLPE_DE_SUERTE,
];

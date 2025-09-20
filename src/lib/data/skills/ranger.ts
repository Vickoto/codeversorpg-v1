/**
 * @fileOverview Grimorio del Guardabosques (Versión 1.0).
 * Forjado para establecer las habilidades básicas de la clase.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const DISPARO_PRECISO: Habilidad = {
    id: 'skill-ranger-precise-shot',
    nombre: 'Disparo Preciso',
    descripcion: 'Un ataque con alta probabilidad de crítico.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 1,
    costeEnergia: 18,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [40, 48, 56, 65, 75] }
    }
};

export const INSTINTO_CAZADOR: Habilidad = {
    id: 'skill-ranger-passive-hunter-instinct',
    nombre: 'Instinto de Cazador',
    descripcion: 'Tus sentidos agudizados aumentan tu Destreza permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 3 ---
export const TIRO_TRIPLE: Habilidad = {
    id: 'skill-ranger-triple-shot',
    nombre: 'Tiro Triple',
    descripcion: 'Lanza 3 flechas rápidas, cada una con un 60% del daño normal.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 3,
    costeEnergia: 25,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [60, 65, 70, 75, 80] } // % del daño normal por flecha
    }
};

export const MOVIMIENTO_AGIL: Habilidad = {
    id: 'skill-ranger-passive-agile-movement',
    nombre: 'Movimiento Ágil',
    descripcion: 'Te mueves con la gracia de un depredador. Aumenta tu Agilidad permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 5 ---
export const TRAMPA_DE_OSOS: Habilidad = {
    id: 'skill-ranger-bear-trap',
    nombre: 'Trampa de Osos',
    descripcion: 'Coloca una trampa. Si un enemigo ataca físicamente, queda aturdido por 1 turno y recibe daño.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'ranger',
    nivelRequerido: 5,
    costeEnergia: 20,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4],
      efectosPorNivel: { valor: [25, 35, 50] } // Daño de la trampa
    }
};

export const SUPERVIVIENTE: Habilidad = {
    id: 'skill-ranger-passive-survivor',
    nombre: 'Superviviente',
    descripcion: 'Conoces la naturaleza. Aumenta tu Constitución permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'ranger',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Ultimate Nivel 10 ---
export const LLUVIA_DE_FLECHAS: Habilidad = {
    id: 'skill-ranger-ultimate-arrow-rain',
    nombre: 'Lluvia de Flechas',
    descripcion: 'Una andanada de flechas que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'ranger',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 7,
    maestria: {
        nivel: 1,
        costeMejora: [5, 7],
        efectosPorNivel: { valor: [90, 120, 150] }
    }
};

// --- Estructura de Elección de Habilidades ---
export const RANGER_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [DISPARO_PRECISO, INSTINTO_CAZADOR],
    3: [TIRO_TRIPLE, MOVIMIENTO_AGIL],
    5: [TRAMPA_DE_OSOS, SUPERVIVIENTE],
};

// --- Exportación de todas las habilidades ---
export const ALL_RANGER_SKILLS: Habilidad[] = [
    DISPARO_PRECISO, INSTINTO_CAZADOR,
    TIRO_TRIPLE, MOVIMIENTO_AGIL,
    TRAMPA_DE_OSOS, SUPERVIVIENTE,
    LLUVIA_DE_FLECHAS,
];

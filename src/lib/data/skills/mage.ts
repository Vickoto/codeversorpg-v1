/**
 * @fileOverview Grimorio de Prueba del Mago (Versión 1.0).
 * Contiene un conjunto básico de habilidades para verificar la funcionalidad del Alma del Mago.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Fundamentales ---

export const CHISPA_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-spark',
    nombre: 'Chispa de Maná',
    descripcion: 'Un proyectil de energía mágica pura. Eficiente y directo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 1, 2, 2, 3],
      efectosPorNivel: { valor: [25, 30, 35, 40, 45] }
    }
};

export const BARRERA_DE_CRISTAL: Habilidad = {
    id: 'skill-mage-crystal-barrier',
    nombre: 'Barrera de Cristal',
    descripcion: 'Crea una barrera arcana que aumenta la Defensa Mágica por 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [10, 15, 20, 25, 30] } // % de aumento
    }
};

export const MEDITACION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-meditation',
    nombre: 'Meditación Arcana',
    descripcion: 'Tu profunda conexión con el maná aumenta tu Intelecto permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};


// --- Estructura de Elección de Habilidades de Prueba ---
export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_MANA, MEDITACION_ARCANA], // Aprende pasiva automáticamente
    3: [BARRERA_DE_CRISTAL],
};


// --- Exportación de todas las habilidades ---
export const ALL_MAGE_SKILLS: Habilidad[] = [
    CHISPA_DE_MANA,
    BARRERA_DE_CRISTAL,
    MEDITACION_ARCANA,
];

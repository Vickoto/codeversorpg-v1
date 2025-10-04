/**
 * @fileoverview Grimorio Forjado: Corazón de León.
 * Contiene la definición de la habilidad pasiva dual para probar la
 * Ley del Poder Acumulado en múltiples atributos.
 */

import type { Habilidad } from "@/lib/types";

export const CORAZON_DE_LEON: Habilidad = {
    id: 'skill-warrior-lionheart',
    nombre: 'Corazón de León',
    descripcion: 'Un talento que infunde en el guerrero una valentía indomable, aumentando su Fuerza y Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    stats: {
        'fuerza': [10, 20],
        'constitucion': [10, 20]
    },
    maestria: {
        costeMejora: [1], // Coste para subir a nivel 2
        efectosPorNivel: { },
    },
};

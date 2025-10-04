/**
 * @fileoverview Grimorio Forjado: Furia por Porcentaje.
 * Contiene la definición de la nueva habilidad pasiva del Guerrero que
 * otorga un bono porcentual a la Fuerza.
 */

import type { Habilidad } from '@/lib/types';

export const FURIA_PORCENTUAL: Habilidad = {
    id: 'skill-warrior-fury-percent',
    nombre: 'Furia por Porcentaje',
    descripcion: 'Un talento pasivo que convierte tu ira en un multiplicador de poder, aumentando tu Fuerza en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    stats: {
        percents: {
            fuerza: [20, 40], // +20% a nivel 1, +40% a nivel 2
        }
    },
    maestria: {
        costeMejora: [2], // Coste para subir a nivel 2
        efectosPorNivel: {},
    },
};

/**
 * @fileoverview Grimorio Forjado: Corazón de León.
 * Un talento pasivo que otorga bonos a múltiples estadísticas.
 * v4.0: Se corrige la progresión para que sea numérica.
 */

import type { Habilidad } from '@/lib/types';

export const CORAZON_DE_LEON: Habilidad = {
    id: 'skill-warrior-lionheart',
    nombre: 'Corazón de León',
    descripcion: 'Un talento pasivo que otorga un bono a la Fuerza y la Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    stats: {
        flats: {
            fuerza:       [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
            constitucion: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
        }
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: {},
    },
};

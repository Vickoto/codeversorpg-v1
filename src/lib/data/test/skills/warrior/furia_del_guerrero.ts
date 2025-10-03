/**
 * @fileoverview Grimorio de Prueba: Furia del Guerrero.
 * Un talento pasivo simple diseñado para aislar y probar la lógica de bonificaciones.
 */

import type { Habilidad } from '@/lib/types';

export const FURIA_DEL_GUERRERO: Habilidad = {
    id: 'skill-warrior-test-fury',
    nombre: 'Furia del Guerrero',
    descripcion: 'Un talento de prueba que otorga un bono fijo de Fuerza.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    stats: {
        'fuerza': [10, 20]
    },
    maestria: {
        costeMejora: [1], // Coste para subir a nivel 2
        efectosPorNivel: { },
    },
};

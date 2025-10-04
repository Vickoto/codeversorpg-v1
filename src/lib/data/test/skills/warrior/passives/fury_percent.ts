/**
 * @fileoverview Grimorio Forjado: Furia Porcentual.
 * Contiene la definición de la nueva habilidad pasiva que otorga un bono porcentual a la Fuerza.
 */

import type { Habilidad } from '@/lib/types';

export const FURIA_PORCENTUAL: Habilidad = {
    id: 'skill-warrior-fury-percent',
    nombre: 'Furia Porcentual',
    descripcion: 'Un talento pasivo que canaliza tu ira interior en un aumento porcentual de tu Fuerza total.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    stats: {
        percents: { 
            fuerza: [5, 7, 9, 12, 15, 18, 22, 26, 30, 35] 
        }
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { },
    },
};

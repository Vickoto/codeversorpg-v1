/**
 * @fileoverview Grimorio de Segundo Aliento.Max (Plus Plus).
 * Contiene la definición de la evolución final de la curación del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-3',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'La encarnación de la tenacidad. Te niegas a caer, restaurando una enorme cantidad de HP en un instante.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.5 }],
    evolucionDe: 'skill-warrior-second-wind-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [280, 310, 340, 375, 410],
            costeEnergia: [50, 55, 61, 68, 75],
        },
    },
};

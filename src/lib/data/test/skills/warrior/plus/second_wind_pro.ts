/**
 * @fileoverview Grimorio de Segundo Aliento.Pro (Plus).
 * Contiene la definición de la primera evolución de la curación del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const SEGUNDO_ALIENTO_PRO: Habilidad = {
    id: 'skill-warrior-second-wind-2',
    nombre: 'Segundo Aliento.Pro',
    descripcion: 'Canalizas tu voluntad de sobrevivir, recuperando una cantidad considerable de HP. Puede evolucionar a .Max.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7, 
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    evolucionDe: 'skill-warrior-second-wind',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-3',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [150, 170, 190, 215, 240],
            costeEnergia: [35, 38, 42, 47, 52],
        },
    },
};

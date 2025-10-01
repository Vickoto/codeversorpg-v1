/**
 * @fileoverview Grimorio Forjado: Corte Poderoso.Max.
 * Evolución final de la habilidad de daño del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const CORTE_PODEROSO_MAX: Habilidad = {
    id: 'skill-warrior-power-cleave-3',
    nombre: 'Corte Poderoso.Max',
    descripcion: 'La manifestación definitiva del poder del Guerrero. Un solo corte capaz de partir montañas y voluntades, ignorando un porcentaje de la armadura enemiga.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 21,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.2 }],
    efectosSecundarios: [{ efectoId: 'reduccionDefensa', probabilidad: 0.5, duracion: 3, valorFijo: '-25%' }],
    evolucionDe: 'skill-warrior-power-cleave-2',
    maestria: {
        costeMejora: [4, 5, 6, 7],
        efectosPorNivel: {
            valor: [250, 280, 310, 345, 380],
            costeEnergia: [45, 49, 54, 60, 66],
        },
    },
};

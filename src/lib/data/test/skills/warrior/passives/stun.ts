/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 * v3.0: Se incrusta directamente la definición del bono.
 */

import type { Habilidad } from '@/lib/types';

export const IMPACTO_CONTUNDENTE: Habilidad = {
    id: 'skill-warrior-passive-stun',
    nombre: 'Impacto Contundente',
    descripcion: 'Aprendes a golpear en los puntos débiles, otorgando a tus habilidades de impacto un bono a la probabilidad de Aturdir al enemigo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 4,
    bono: {
        tipo: 'probAturdimientoBono',
        valorPorNivel: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15]
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15] },
    },
};

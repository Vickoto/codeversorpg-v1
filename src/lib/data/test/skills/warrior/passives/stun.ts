/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * v4.0: Restaurado a la Ley del Poder Individual, usando 'stats'.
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
    stats: {
        'probAturdimientoBono': [2, 3, 4, 5, 6, 7, 8, 10, 12, 15]
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { }, 
    },
};

/**
 * @fileoverview Pergamino de Vigor Inagotable.
 * v3.0: Restaurado a la Ley del Poder Individual, usando 'stats' para los porcentajes.
 */

import type { Habilidad } from '@/lib/types';

export const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 8,
    stats: {
        'aumentoEnergiaPorcentual': [5, 8, 11, 15, 20]
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { },
    },
};

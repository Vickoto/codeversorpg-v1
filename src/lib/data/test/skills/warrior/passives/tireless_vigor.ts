/**
 * @fileoverview Pergamino de Vigor Inagotable.
 * v2.0: Se purga la propiedad 'bono' para unificar la lógica de estadísticas.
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
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['5%', '8%', '11%', '15%', '20%'] },
    },
};

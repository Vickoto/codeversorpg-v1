/**
 * @fileoverview Pergamino de Venta: Vigor Inagotable.
 * Contiene la definición de la habilidad pasiva que aumenta la energía del Guerrero,
 * destinada a ser vendida por el Mercader de Habilidades.
 * v2.0: Se ajusta el nivel requerido a 1.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_ENERGIA_PORCENTUAL_PASIVA } from '@/lib/data/skills/shared/passives';

export const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1, // Talento de tutor, no ligado a nivel de Job
    bono: BONO_ENERGIA_PORCENTUAL_PASIVA,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_ENERGIA_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

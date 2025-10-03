/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 * v2.0: Se expande la maestría a 10 niveles.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_PROB_ATURDIMIENTO } from '@/lib/data/skills/shared/passives';


export const IMPACTO_CONTUNDENTE: Habilidad = {
    id: 'skill-warrior-passive-stun',
    nombre: 'Impacto Contundente',
    descripcion: 'Aprendes a golpear en los puntos débiles, otorgando a tus habilidades de impacto un bono a la probabilidad de Aturdir al enemigo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 4,
    bono: BONO_PROB_ATURDIMIENTO,
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_PROB_ATURDIMIENTO.valorPorNivel },
    },
};

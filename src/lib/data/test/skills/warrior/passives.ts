/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA, BONO_PROB_ATURDIMIENTO } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-passive-fury',
    nombre: 'Furia Controlada',
    descripcion: 'Un talento pasivo que canaliza tu ira interior, aumentando permanentemente tu atributo de Fuerza.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    bono: BONO_FUERZA_PASIVA,
    maestria: {
        costeMejora: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA.valorPorNivel },
    },
};

export const IMPACTO_CONTUNDENTE: Habilidad = {
    id: 'skill-warrior-passive-stun',
    nombre: 'Impacto Contundente',
    descripcion: 'Aprendes a golpear en los puntos débiles. Otorga a tus habilidades de impacto una probabilidad de Aturdir al enemigo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 4,
    bono: BONO_PROB_ATURDIMIENTO,
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5, 6],
        efectosPorNivel: { valor: BONO_PROB_ATURDIMIENTO.valorPorNivel },
    },
};

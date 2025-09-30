/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 * v2.0: Se adapta a la nueva ley de Evolución de Pasivas.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA, BONO_PROB_ATURDIMIENTO } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-passive-fury-1',
    nombre: 'Furia Controlada()',
    descripcion: 'Un talento pasivo que canaliza tu ira interior, aumentando permanentemente tu atributo de Fuerza. Evoluciona con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    bono: BONO_FUERZA_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-passive-fury-2',
    },
    maestria: {
        costeMejora: [1, 1, 1, 1, 2, 2, 2, 2, 3], // 9 mejoras para llegar a nivel 10
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA.valorPorNivel },
    },
};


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

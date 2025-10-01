/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 * v2.0: Se adapta a la nueva ley de Evolución de Pasivas.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA } from '@/lib/data/skills/shared/passives';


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

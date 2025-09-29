/**
 * @fileoverview Grimorio de Furia Controlada.Pro (Pasiva Pro).
 * Primera evolución del talento de Fuerza del Guerrero.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA_PRO } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA_PRO: Habilidad = {
    id: 'skill-warrior-passive-fury-2',
    nombre: 'Furia Controlada.Pro',
    descripcion: 'Tu control sobre tu furia interior se ha refinado. El poder fluye con mayor intensidad. Puede evolucionar a Furia Controlada.Max.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: BONO_FUERZA_PASIVA_PRO,
    evolucionDe: 'skill-warrior-passive-fury-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-fury-3',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_PRO.valorPorNivel },
    },
};

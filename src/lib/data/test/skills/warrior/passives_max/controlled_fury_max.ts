/**
 * @fileoverview Grimorio de Furia Controlada.Max (Pasiva Máxima).
 * Evolución final del talento de Fuerza del Guerrero.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA_MAX: Habilidad = {
    id: 'skill-warrior-passive-fury-3',
    nombre: 'Furia Controlada.Max',
    descripcion: 'Tu furia es una tormenta perfecta y controlada, un torrente de poder que te convierte en una fuerza de la naturaleza. Este es el pináculo de tu fuerza.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 20,
    bono: BONO_FUERZA_PASIVA_MAX,
    evolucionDe: 'skill-warrior-passive-fury-2',
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_MAX.valorPorNivel },
    },
};

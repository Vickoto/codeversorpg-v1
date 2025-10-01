/**
 * @fileoverview Pergamino Forjado: Veterano de Batalla.Max.
 * Evolución final de la pasiva de Constitución.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_CONSTITUCION_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VETERANO_DE_BATALLA_MAX: Habilidad = {
    id: 'skill-warrior-battle-veteran-max',
    nombre: 'Veterano de Batalla.Max',
    descripcion: 'Tu cuerpo es un bastión inexpugnable. Tu Constitución alcanza cotas sobrehumanas.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 28, 
    bono: BONO_CONSTITUCION_PASIVA_MAX,
    evolucionDe: 'skill-warrior-battle-veteran-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA_MAX.valorPorNivel },
    },
};

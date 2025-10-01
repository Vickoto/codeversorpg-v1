/**
 * @fileoverview Pergamino Forjado: Veterano de Batalla.Pro.
 * Evolución de la pasiva de Constitución.
 * v3.0: Nivel requerido ajustado a 18 por orden del Arquitecto.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_CONSTITUCION_PASIVA_PRO } from '@/lib/data/skills/shared/passives';

export const VETERANO_DE_BATALLA_PRO: Habilidad = {
    id: 'skill-warrior-battle-veteran-pro',
    nombre: 'Veterano de Batalla.Pro',
    descripcion: 'Tu cuerpo es una fortaleza. Aumenta considerablemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 14, 
    bono: BONO_CONSTITUCION_PASIVA_PRO,
    evolucionDe: 'skill-warrior-battle-veteran',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-battle-veteran-max',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA_PRO.valorPorNivel },
    },
};

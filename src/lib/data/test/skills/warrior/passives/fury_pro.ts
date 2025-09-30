/**
 * @fileoverview Grimorio Forjado: Furia Controlada.Pro.
 * Define la evolución de la pasiva de Fuerza del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA_PRO } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA_PRO: Habilidad = {
    id: 'skill-warrior-passive-fury-2',
    nombre: 'Furia Controlada.Pro',
    descripcion: 'Tu control sobre la furia se refina, aumentando tu Fuerza considerablemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 12,
    bono: BONO_FUERZA_PASIVA_PRO,
    evolucionDe: 'skill-warrior-passive-fury-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-fury-3',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_PRO.valorPorNivel },
    },
};

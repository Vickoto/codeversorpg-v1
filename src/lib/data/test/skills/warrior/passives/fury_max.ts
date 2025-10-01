/**
 * @fileoverview Grimorio Forjado: Furia Controlada.Max.
 * Evolución final de la pasiva de Fuerza del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA_MAX: Habilidad = {
    id: 'skill-warrior-passive-fury-3',
    nombre: 'Furia Controlada.Max',
    descripcion: 'Tu furia es una tormenta perfecta que te convierte en una fuerza de la naturaleza. Tu Fuerza aumenta a niveles legendarios.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 22,
    bono: BONO_FUERZA_PASIVA_MAX,
    evolucionDe: 'skill-warrior-passive-fury-2',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_MAX.valorPorNivel },
    },
};

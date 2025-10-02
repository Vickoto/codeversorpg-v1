/**
 * @fileoverview Pergamino Forjado: El Linaje del Veterano.
 * Contiene la definición completa del linaje de habilidades pasivas de Constitución.
 * v3.0: Se expande la maestría de la habilidad base a 10 niveles.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_CONSTITUCION_PASIVA, BONO_CONSTITUCION_PASIVA_PRO, BONO_CONSTITUCION_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-battle-veteran',
    nombre: 'Veterano de Batalla()',
    descripcion: 'Tu cuerpo se ha acostumbrado al rigor del combate, aumentando permanentemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 14,
    bono: BONO_CONSTITUCION_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-battle-veteran-pro',
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA.valorPorNivel },
    },
};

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

export const VETERANO_DE_BATALLA_MAX: Habilidad = {
    id: 'skill-warrior-battle-veteran-max',
    nombre: 'Veterano de Batalla.Max',
    descripcion: 'Tu cuerpo es un bastión inexpugnable. Tu Constitución alcanza cotas sobrehumanas.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 24, 
    bono: BONO_CONSTITUCION_PASIVA_MAX,
    evolucionDe: 'skill-warrior-battle-veteran-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA_MAX.valorPorNivel },
    },
};

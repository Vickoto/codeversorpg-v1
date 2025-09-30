/**
 * @fileoverview Pergamino de Venta: Veterano de Batalla.
 * Contiene la definición de la habilidad pasiva de Constitución del Guerrero,
 * destinada a ser vendida por el Mercader de Habilidades.
 * v3.0: Nivel requerido ajustado a 14 por orden del Arquitecto.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_CONSTITUCION_PASIVA } from '@/lib/data/skills/shared/passives';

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
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA.valorPorNivel },
    },
};

/**
 * @fileoverview Pergamino de Piel de Hierro.
 * Contiene la definición de la nueva habilidad pasiva de Constitución del Guerrero y su linaje evolutivo.
 * v2.0: Se corrige para que otorgue Constitución en lugar de Defensa Física directa.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_CONSTITUCION_PASIVA, BONO_CONSTITUCION_PASIVA_PRO, BONO_CONSTITUCION_PASIVA_MAX } from '@/lib/data/skills/shared/passives';


export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-passive-iron-skin-1',
    nombre: 'Piel de Hierro()',
    descripcion: 'Aumenta permanentemente tu Constitución base, preparándote para resistir los golpes más duros. Evoluciona con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 8,
    bono: BONO_CONSTITUCION_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-passive-iron-skin-2',
    },
    maestria: {
        costeMejora: [1, 1, 1, 1, 2, 2, 2, 2, 3], // 9 mejoras para llegar a nivel 10
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA.valorPorNivel },
    },
};

export const PIEL_DE_HIERRO_PRO: Habilidad = {
    id: 'skill-warrior-passive-iron-skin-2',
    nombre: 'Piel de Hierro.Pro',
    descripcion: 'Tu piel adquiere la dureza del acero forjado. Tu Constitución aumenta considerablemente. Puede evolucionar a .Max.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 15, // Ejemplo
    bono: BONO_CONSTITUCION_PASIVA_PRO,
    evolucionDe: 'skill-warrior-passive-iron-skin-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-iron-skin-3',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA_PRO.valorPorNivel },
    },
};

export const PIEL_DE_HIERRO_MAX: Habilidad = {
    id: 'skill-warrior-passive-iron-skin-3',
    nombre: 'Piel de Hierro.Max',
    descripcion: 'Tu cuerpo es una fortaleza viviente. Tu Constitución alcanza niveles legendarios.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 25, // Ejemplo
    bono: BONO_CONSTITUCION_PASIVA_MAX,
    evolucionDe: 'skill-warrior-passive-iron-skin-2',
    maestria: {
        costeMejora: [4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_CONSTITUCION_PASIVA_MAX.valorPorNivel },
    },
};

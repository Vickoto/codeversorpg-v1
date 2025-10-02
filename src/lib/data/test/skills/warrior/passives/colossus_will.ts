/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que otorga Regeneración Vital al Guerrero.
 * v3.0: Se expande la maestría a 10 niveles y se vincula al nuevo molde de bono.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_REGENERACION_VITAL_PASIVA, BONO_REGENERACION_VITAL_PASIVA_PRO, BONO_REGENERACION_VITAL_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu vitalidad es inmensa, otorgándote una regeneración de vida constante cada turno en combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    bono: BONO_REGENERACION_VITAL_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 3, 4, 4, 4, 5],
        efectosPorNivel: { valor: BONO_REGENERACION_VITAL_PASIVA.valorPorNivel },
    },
};

// Placeholders for evolutions
export const VOLUNTAD_COLOSO_PRO: Habilidad = { 
    id: 'skill-warrior-colossus-will-pro', 
    nombre: 'Voluntad del Coloso.Pro', 
    descripcion: 'Tu fuerza vital es legendaria. Aumenta la regeneración de vida por turno.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 19,
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    bono: BONO_REGENERACION_VITAL_PASIVA_PRO,
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_REGENERACION_VITAL_PASIVA_PRO.valorPorNivel },
    }
};
export const VOLUNTAD_COLOSO_MAX: Habilidad = { 
    id: 'skill-warrior-colossus-will-max', 
    nombre: 'Voluntad del Coloso.Max', 
    descripcion: 'Tu vitalidad es la de un titán. La regeneración de vida es masiva.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 29,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    bono: BONO_REGENERACION_VITAL_PASIVA_MAX,
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_REGENERACION_VITAL_PASIVA_MAX.valorPorNivel },
    }
};

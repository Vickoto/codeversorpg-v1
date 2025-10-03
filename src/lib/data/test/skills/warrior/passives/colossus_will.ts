/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que ahora otorga un Escudo de Batalla al Guerrero.
 * v6.0: Se cambia el bono a `aumentoHpPorcentual`.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_HP_MAX_PORCENTUAL_PASIVA, BONO_HP_MAX_PORCENTUAL_PASIVA_PRO, BONO_HP_MAX_PORCENTUAL_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu vitalidad rivaliza con la de los gigantes, aumentando tus Puntos de Vida máximos en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 3, 4, 4, 4, 5],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

export const VOLUNTAD_COLOSO_PRO: Habilidad = { 
    id: 'skill-warrior-colossus-will-pro', 
    nombre: 'Voluntad del Coloso.Pro', 
    descripcion: 'Tu voluntad es legendaria, aumentando aún más tus Puntos de Vida máximos.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 19,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO,
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO.valorPorNivel },
    }
};
export const VOLUNTAD_COLOSO_MAX: Habilidad = { 
    id: 'skill-warrior-colossus-will-max', 
    nombre: 'Voluntad del Coloso.Max', 
    descripcion: 'Tu voluntad es la de un titán. Tu vitalidad es colosal.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 29,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX.valorPorNivel },
    }
};

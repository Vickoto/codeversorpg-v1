/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que ahora otorga un Escudo de Batalla al Guerrero.
 * v6.0: Se cambia el bono a `aumentoHpPorcentual`.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_HP_MAX_PORCENTUAL_PASIVA } from '@/lib/data/skills/shared/passives';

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

// Placeholders for evolutions
export const VOLUNTAD_COLOSO_PRO: Habilidad = { 
    id: 'skill-warrior-colossus-will-pro', 
    nombre: 'Voluntad del Coloso.Pro', 
    descripcion: 'Tu voluntad es legendaria, manifestando un escudo aún más resistente.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 19,
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    // bono: BONO_ESCUDO_PASIVO_GUERRERO_PRO, // Placeholder
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: [] },
    }
};
export const VOLUNTAD_COLOSO_MAX: Habilidad = { 
    id: 'skill-warrior-colossus-will-max', 
    nombre: 'Voluntad del Coloso.Max', 
    descripcion: 'Tu voluntad es la de un titán. Tu escudo es casi inquebrantable.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 29,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    // bono: BONO_ESCUDO_PASIVO_GUERRERO_MAX, // Placeholder
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: [] },
    }
};
